package expo.modules.cloudoffsync

import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

class CloudOffSyncModule : Module() {
  override fun definition() = ModuleDefinition {
    Name("CloudOffSync")

    AsyncFunction("getMasterSyncState") {
      controller().read().toMap()
    }

    AsyncFunction("setMasterSyncAutomatically") { enabled: Boolean ->
      controller().write(enabled).toMap()
    }

    AsyncFunction("isPackageInstalled") { packageName: String ->
      controller().isPackageInstalled(packageName)
    }
  }

  private fun controller(): MasterSyncController {
    val context = requireNotNull(appContext.reactContext)
    return MasterSyncController(context)
  }
}
