var entryStore = Ext.create('Ext.data.Store', {
    fields: ['id', 'prefix', 'gender', 'prefOf'],
    data: []
});

function loadData() {

    PrefixService.listPrefixes(function (data) {

        entryStore.removeAll();
        entryStore.loadData(data);
        entryStore.commitChanges();

        var grid = Ext.ComponentQuery.query('#entryGrid')[0];
        if (grid) {
            grid.getView().refresh();
        }
    });
}


function editWindow(record) {

    Ext.create('Ext.window.Window', {
        title: 'Update record',
        width: 400,
        modal: true,
        layout: 'fit',

        items: [{
            xtype: 'form',
            padding: 20,

            items: [

                {
                    xtype: 'combobox',
                    fieldLabel: 'Prefix',
                    name: 'prefix',
                    store: ['Mr.', 'Mrs.', 'Ms.', 'Dr.', 'Prof.', 'Master', 'Baby Boy Of', 'Baby Girl Of'],
                    value: record.get('prefix')
                },
                {
                    xtype: 'combobox',
                    fieldLabel: 'Gender',
                    name: 'gender',
                    store: ['Male', 'Female', 'Other'],
                    value: record.get('gender')
                },
                {
                    xtype: 'combobox',
                    fieldLabel: 'Prefix Of',
                    name: 'prefOf',
                    store: ['S/O', 'D/O', 'W/O', 'H/O', 'F/O', 'M/O'],
                    value: record.get('prefOf')
                }

            ],

            buttons: [{
                text: 'Update',

                handler: function (btn) {

                    var form = btn.up('form');
                    var values = form.getValues();

                    PrefixService.updatePrefix(
                        record.get('id'),
                        values.prefix,
                        values.gender,
                        values.prefOf,
                        function () {

                            loadData();

                            Ext.toast('Entry updated successfully!');
                            btn.up('window').close();
                        }
                    );
                }
            }]
        }]
    }).show();
}


var tab4 = {

    title: 'Entry (DWR)',
    xtype: 'panel',
    padding: 15,
    layout: { type: 'vbox', align: 'stretch' },

    listeners: {
        activate: loadData
    },

    items: [

        {
            xtype: 'form',
            layout: 'hbox',
            margin: '0 0 15 0',

            items: [

                {
                    xtype: 'combobox',
                    fieldLabel: 'Prefix',
                    name: 'prefix',
                    store: ['Mr.', 'Mrs.', 'Ms.', 'Dr.', 'Prof.', 'Master', 'Baby Boy Of', 'Baby Girl Of']
                },

                {
                    xtype: 'combobox',
                    fieldLabel: 'Gender',
                    name: 'gender',
                    store: ['Male', 'Female', 'Other'],
                    margin: '0 10 0 10'
                },

                {
                    xtype: 'combobox',
                    fieldLabel: 'Prefix Of',
                    name: 'prefOf',
                    store: ['S/O', 'D/O', 'W/O', 'H/O', 'F/O', 'M/O']
                },

                {
                    xtype: 'button',
                    text: 'Add',
                    margin: '0 0 0 10',

                    handler: function (btn) {

                        var form = btn.up('form');
                        var values = form.getValues();

                        if (!values.prefix || !values.gender || !values.prefOf) {
                            Ext.Msg.alert('Error', 'Fill all fields');
                            return;
                        }

                        PrefixService.addPrefix(
                            values.prefix,
                            values.gender,
                            values.prefOf,
                            function () {

                                loadData();
                                form.reset();

                                Ext.toast('Entry added successfully!');
                            }
                        );
                    }
                }
            ]
        },


        {
            xtype: 'grid',
            itemId: 'entryGrid',
            store: entryStore,
            flex: 1,

            columns: [

                { text: 'ID', dataIndex: 'id', width: 100 },
                { text: 'Prefix', dataIndex: 'prefix', width: 350 },
                { text: 'Gender', dataIndex: 'gender', width: 350 },
                { text: 'Prefix Of', dataIndex: 'prefOf', width: 350 },

                {
                    xtype: 'actioncolumn',
                    text: "Delete",
                    width: 100,
                    items: [{
                        iconCls: 'x-fa fa-trash',
                        tooltip: 'Delete',

                        handler: function (grid, rowIndex) {

                            var record = entryStore.getAt(rowIndex);

                            Ext.Msg.confirm(
                                'Confirm',
                                'Delete this entry?',
                                function (choice) {

                                    if (choice === 'yes') {

                                        PrefixService.deletePrefix(
                                            record.get('id'),
                                            function () {

                                                loadData();
                                                Ext.toast('Deleted successfully!');
                                            }
                                        );
                                    }
                                }
                            );
                        }
                    }]
                },

                {
                    xtype: 'actioncolumn',
                    text: "Update",
                    width: 100,
                    items: [{
                        iconCls: 'x-fa fa-edit',
                        tooltip: 'Edit',
                        handler: function (grid, rowIndex) {
                            editWindow(entryStore.getAt(rowIndex));
                        }
                    }]
                }
            ]
        }
    ]
};
