function refreshLogs() {

    Ext.Ajax.request({
        url: baseUrl + '/api/scheduler/logs',
        method: 'GET',

        success: function (res) {

            var data = JSON.parse(res.responseText);

            var area =
                Ext.ComponentQuery.query('#logArea')[0];

            area.setValue(data.join('\n'));
        }
    });
}

var tab8 = {
    title: 'Cron Scheduler',
    xtype: 'panel',
    padding: 20,
    layout: 'vbox',

    listeners: {
        activate: function () {
            setInterval(refreshLogs, 2000);
        }
    },

    items: [

        // 🔥 Duration dropdown
        {
            xtype: 'combo',
            fieldLabel: 'Run Every',
            itemId: 'secCombo',
            store: [
                ['5', '5 seconds'],
                ['10', '10 seconds'],
                ['30', '30 seconds'],
                ['60', '1 minute']
            ],
            value: '5',
            width: 250
        },

        // 🔥 Start
        {
            xtype: 'button',
            text: 'Start Job',

            handler: function (btn) {

                var sec = btn.up('panel')
                    .down('#secCombo').getValue();

                Ext.Ajax.request({
                    url: baseUrl + '/api/scheduler/seconds',
                    method: 'POST',
                    params: { sec: sec },

                    success: function (res) {
                        Ext.toast(res.responseText);
                    }
                });
            }
        },

        // 🔥 Stop
        {
            xtype: 'button',
            text: 'Stop Job',
            margin: '10 0 0 0',

            handler: function () {

                Ext.Ajax.request({
                    url: baseUrl + '/api/scheduler/stop',
                    method: 'POST',

                    success: function (res) {
                        Ext.toast(res.responseText);
                    }
                });
            }
        },

        // 🔥 Clear Logs
        {
            xtype: 'button',
            text: 'Clear Logs',
            margin: '10 0 0 0',

            handler: function () {

                Ext.Ajax.request({
                    url: baseUrl + '/api/scheduler/clearLogs',
                    method: 'POST',

                    success: function () {
                        refreshLogs();
                    }
                });
            }
        },

        // 🔥 Log panel
        {
            xtype: 'textarea',
            itemId: 'logArea',
            width: 500,
            height: 250,
            margin: '20 0 0 0',
            readOnly: true
        }
    ]
};
