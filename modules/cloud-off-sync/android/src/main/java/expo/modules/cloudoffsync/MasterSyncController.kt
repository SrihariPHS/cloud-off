package expo.modules.cloudoffsync

import android.Manifest
import android.content.ContentResolver
import android.content.Context
import android.content.pm.PackageManager
import androidx.core.content.ContextCompat

data class MasterSyncSnapshot(
  val enabled: Boolean?,
  val canRead: Boolean,
  val canWrite: Boolean,
  val errorCode: String?
) {
  fun toMap(): Map<String, Any?> = mapOf(
    "enabled" to enabled,
    "canRead" to canRead,
    "canWrite" to canWrite,
    "errorCode" to errorCode
  )
}

class MasterSyncController(private val context: Context) {
  fun read(): MasterSyncSnapshot {
    val canRead = hasPermission(Manifest.permission.READ_SYNC_SETTINGS)
    if (!canRead) {
      return MasterSyncSnapshot(null, false, hasPermission(Manifest.permission.WRITE_SYNC_SETTINGS), "READ_PERMISSION_DENIED")
    }

    return try {
      MasterSyncSnapshot(
        ContentResolver.getMasterSyncAutomatically(),
        true,
        hasPermission(Manifest.permission.WRITE_SYNC_SETTINGS),
        null
      )
    } catch (_: SecurityException) {
      MasterSyncSnapshot(null, true, hasPermission(Manifest.permission.WRITE_SYNC_SETTINGS), "READ_FAILED")
    }
  }

  fun write(enabled: Boolean): MasterSyncSnapshot {
    val canWrite = hasPermission(Manifest.permission.WRITE_SYNC_SETTINGS)
    if (!canWrite) {
      return MasterSyncSnapshot(null, hasPermission(Manifest.permission.READ_SYNC_SETTINGS), false, "WRITE_PERMISSION_DENIED")
    }

    return try {
      ContentResolver.setMasterSyncAutomatically(enabled)
      val snapshot = read()
      if (snapshot.canRead && snapshot.enabled != enabled) {
        snapshot.copy(errorCode = "VERIFICATION_FAILED")
      } else {
        snapshot
      }
    } catch (_: SecurityException) {
      MasterSyncSnapshot(null, hasPermission(Manifest.permission.READ_SYNC_SETTINGS), true, "WRITE_FAILED")
    }
  }

  fun isPackageInstalled(packageName: String): Boolean {
    return try {
      context.packageManager.getPackageInfo(packageName, 0)
      true
    } catch (_: PackageManager.NameNotFoundException) {
      false
    } catch (_: SecurityException) {
      false
    }
  }

  private fun hasPermission(permission: String): Boolean {
    return ContextCompat.checkSelfPermission(context, permission) == PackageManager.PERMISSION_GRANTED
  }
}
