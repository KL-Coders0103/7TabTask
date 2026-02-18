Ext.onReady(function () {
    Ext.create('Ext.tab.Panel', {
        renderTo: 'tabsContainer',
        width: '100%',
        height: 600,
             items: [
                  tab1,
                  tab2,
                  tab3,
                  tab4,
                  tab5,
                  tab6,
                  tab7,
                  tab8,
            ]
        });
});