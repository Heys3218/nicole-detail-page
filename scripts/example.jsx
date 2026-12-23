#target photoshop
#include "photoshop.jsxinc"
// Select a reviewed, saved working PSB. Export into an empty folder only.
(function(){
    if(!app.documents.length) return;
    var doc=app.activeDocument;
    if(!doc.saved || !/详情\.psb$/i.test(doc.name)) {alert("请先保存并选中款号详情.psb");return;}
    var cuts=[0],i,g;
    for(i=0;i<doc.guides.length;i++){
        g=doc.guides[i];
        if(g.direction==Direction.HORIZONTAL){
            var y=Math.round(g.coordinate.as("px"));
            if(y>0 && y<doc.height.as("px")) cuts.push(y);
        }
    }
    cuts.push(doc.height.as("px"));
    cuts.sort(function(a,b){return a-b;});
    if(cuts.length<3 || !confirm(doc.name+"\n请核对水平切点\n"+cuts.join(", "))) return;
    var dir=Folder.selectDialog("请选择空的切片目录");
    if(dir) alert(Nicole.slices(doc,dir,cuts).length+" JPG");
}());
