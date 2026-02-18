var contextPath = window.location.pathname.split('/')[1];
var baseUrl = window.location.origin + '/' + contextPath;

var tab7 = {
    title: 'PDF',
    xtype: 'panel',
    padding: 30,
    layout: {
        type: 'vbox',
        align: 'center',
        pack: 'center'
    },

    items: [
        {
            xtype: 'component',
            html: '<h1>Generate PDF Report</h1>',
            margin: '0 0 20 0'
        },
        {
            xtype: 'button',
            text: 'Download PDF',
            iconCls: 'x-fa fa-file-pdf',
            scale: 'large',

            handler: function () {
                window.location = baseUrl + '/api/pdf/export';
            }
        }
    ]
};
