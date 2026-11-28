package expo.modules.cloudoffsync

import android.Manifest
import android.app.Application
import android.content.ContentResolver
import android.content.Context
import androidx.test.core.app.ApplicationProvider
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Before
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner
import org.robolectric.Shadows.shadowOf
import org.robolectric.annotation.Config

@RunWith(RobolectricTestRunner::class)
@Config(sdk = [35])
class MasterSyncControllerTest {
  private lateinit var application: Application
  private lateinit var context: Context
  private lateinit var controller: MasterSyncController

  @Before
  fun setUp() {
    application = ApplicationProvider.getApplicationContext()
    context = application
    controller = MasterSyncController(context)
  }

  @Test
  fun readsVerifiedMasterSyncState() {
    shadowOf(application).grantPermissions(
      Manifest.permission.READ_SYNC_SETTINGS,
      Manifest.permission.WRITE_SYNC_SETTINGS
    )
    ContentResolver.setMasterSyncAutomatically(true)

    val snapshot = controller.read()

    assertTrue(snapshot.canRead)
    assertTrue(snapshot.canWrite)
    assertEquals(true, snapshot.enabled)
    assertNull(snapshot.errorCode)
  }

  @Test
  fun disablesMasterSyncAndVerifiesTheNewValue() {
    shadowOf(application).grantPermissions(
      Manifest.permission.READ_SYNC_SETTINGS,
      Manifest.permission.WRITE_SYNC_SETTINGS
    )
    ContentResolver.setMasterSyncAutomatically(true)

    val snapshot = controller.write(false)

    assertEquals(false, snapshot.enabled)
    assertFalse(ContentResolver.getMasterSyncAutomatically())
    assertNull(snapshot.errorCode)
  }

  @Test
  fun reportsMissingWritePermissionWithoutChangingState() {
    shadowOf(application).grantPermissions(Manifest.permission.READ_SYNC_SETTINGS)
    shadowOf(application).denyPermissions(Manifest.permission.WRITE_SYNC_SETTINGS)
    ContentResolver.setMasterSyncAutomatically(true)

    val snapshot = controller.write(false)

    assertFalse(snapshot.canWrite)
    assertEquals("WRITE_PERMISSION_DENIED", snapshot.errorCode)
    assertTrue(ContentResolver.getMasterSyncAutomatically())
  }

  @Test
  fun reportsUnknownPackageAsNotInstalled() {
    assertFalse(controller.isPackageInstalled("app.cloudoff.does-not-exist"))
  }
}
