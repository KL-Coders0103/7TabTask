var listStore = Ext.create('Ext.data.Store', {
            pageSize:4,
            fields: ['id', 'name', 'role'],
            data: [
                { id: 1, name: 'Amit', role: 'Doctor' },
                { id: 2, name: 'Ravi', role: 'Nurse' },
                { id: 3, name: 'Suresh', role: 'Doctor' },
                { id: 4, name: 'Karan', role: 'Medicine' },
                { id: 5, name: 'Priya', role: 'Nurse' },
                { id: 6, name: 'Neha', role: 'Doctor' },
                { id: 7, name: 'Rahul', role: 'Medicine' },
                { id: 8, name: 'Anjali', role: 'Doctor' },
                { id: 9, name: 'Vikas', role: 'Nurse' },
                { id: 10, name: 'Meena', role: 'Medicine' }
            ],
            proxy: {
                type: 'memory',
                enablePaging: true
            },
            autoLoad: false
});



var tab3 = {
    title: 'List',
    xtype: 'panel',
    layout: 'fit',
    items: [
        {
            xtype: 'grid',
            store: listStore,
            setModal: 'rowModel',

            columns: [
                { text: 'ID', dataIndex: 'id', width: 80, sortable: true },
                { text: 'Name', dataIndex: 'name', width: 550, sortable: true },
                { text: 'Role', dataIndex: 'role', width: 550, sortable: true }
            ],

            dockedItems: [
                {
                    xtype: 'toolbar',
                    dock: 'top',
                    items: [
                        'Search:',
                        {
                            xtype: 'textfield',
                            emptyText: 'Enter name...',
                            listeners: {
                                change: function (field, newValue) {
                                    listStore.clearFilter();

                                    if (newValue) {
                                        listStore.filter({
                                            property: 'name',
                                            value: newValue,
                                            anyMatch: true,
                                            caseSensitive: false
                                        });
                                    }
                                }
                            }
                        }
                    ]
                },
                {
                    xtype: 'toolbar',
                    dock: 'top',
                    items: [
                        'Search:',
                        {
                            xtype: 'textfield',
                            emptyText: 'Enter role...',
                            listeners: {
                                change: function (field, newValue) {
                                    listStore.clearFilter();

                                    if (newValue) {
                                        listStore.filter({
                                            property: 'role',
                                            value: newValue,
                                            anyMatch: true,
                                            caseSensitive: false
                                        });
                                    }
                                }
                            }
                        }
                    ]
                },
                {
                    xtype: 'pagingtoolbar',
                    dock: 'bottom',
                    store: listStore,
                    displayInfo: true
                }
            ]
        }
    ]
};