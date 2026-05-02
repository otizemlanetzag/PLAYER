let list: number[] = []
let זמן_פעולהשניות = 0
let זמן_פעולה_דקות = 0
let זמן_פעולה_שעות = 0
let זמן_פעולה_ימים = 0
input.onButtonPressed(Button.A, function () {
    SmartLogger.logAndRadio([
    SmartLogger.createCV("אור", input.lightLevel()),
    SmartLogger.createCV("קול", input.soundLevelDb()),
    SmartLogger.createCV("מגנטיות", input.magneticForce(Dimension.X)),
    SmartLogger.createCV("זמן הפעולה ", list)
    ])
})
loops.everyInterval(1000, function () {
    זמן_פעולהשניות += 1
})
loops.everyInterval(60000 * 15, function () {
    SmartLogger.logAndRadio([SmartLogger.createCV("טמפרטורה", input.temperature())])
})
basic.forever(function () {
    if (זמן_פעולהשניות <= 60) {
        זמן_פעולהשניות = 0
        זמן_פעולה_דקות += 1
    } else {
        זמן_פעולהשניות = input.runningTime() * 1000
        זמן_פעולה_דקות = זמן_פעולהשניות * 60
        זמן_פעולה_שעות = זמן_פעולה_דקות * 60
        זמן_פעולה_ימים = זמן_פעולה_שעות * 24
    }
    if (זמן_פעולה_דקות <= 60) {
        זמן_פעולה_דקות = 0
        זמן_פעולהשניות = 0
        זמן_פעולה_שעות += 1
    } else {
        זמן_פעולהשניות = input.runningTime() * 1000
        זמן_פעולה_דקות = זמן_פעולהשניות * 60
        זמן_פעולה_שעות = זמן_פעולה_דקות * 60
        זמן_פעולה_ימים = זמן_פעולה_שעות * 24
    }
    if (זמן_פעולה_שעות <= 24) {
        זמן_פעולה_שעות = 0
        זמן_פעולה_ימים += 1
    } else {
        זמן_פעולהשניות = input.runningTime() * 1000
        זמן_פעולה_דקות = זמן_פעולהשניות * 60
        זמן_פעולה_שעות = זמן_פעולה_דקות * 60
        זמן_פעולה_ימים = זמן_פעולה_שעות * 24
    }
    list = [
    זמן_פעולה_ימים,
    זמן_פעולה_שעות,
    זמן_פעולה_דקות,
    זמן_פעולהשניות
    ]
})
loops.everyInterval(3600000 / 4, function () {
    power.lowPowerEnable(LowPowerEnable.Allow)
})
