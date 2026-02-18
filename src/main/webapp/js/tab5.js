var contextPath = window.location.pathname.split('/')[1];
var baseUrl = window.location.origin + '/' + contextPath;

var tab5 = {
    title: 'Excel',
    xtype: 'panel',
    padding: 20,
    layout: 'vbox',

    items: [

        {
            xtype: 'button',
            text: 'Download Excel',
            margin: '10 10 0 0',
            handler: function () {
                window.location = baseUrl + '/api/excel/export';
            }
        },

        {
            xtype: 'button',
            text: 'Download Template',
            margin: '10 10 0 0',
            handler: function () {
                window.location = baseUrl + '/api/excel/export?type=template';
            }
        },

        {
            xtype: 'form',
            enctype: 'multipart/form-data',

            items: [{
                xtype: 'filefield',
                fieldLabel: 'Upload Excel',
                name: 'file',
                allowBlank: false
            },

            {
                xtype: 'container',
                layout: {
                    type: 'hbox',
                    pack: 'center'
                },

                items: [{
                    xtype: 'button',
                    text: 'Upload',

                    handler: function (btn) {

                        var form = btn.up('form').getForm();

                        if (form.isValid()) {

                           form.submit({
                                url: baseUrl + '/api/excel/upload',
                                waitMsg: 'Uploading...',
                                success: function () {
                                    Ext.toast('Uploaded!');
                                }
                            });

                        }
                    }
                }]
            }
         ]

        }
    ]
};
