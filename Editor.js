import { Engine } from './engine.js';
Engine.ExperimentalPrtection = false;
Engine.AllotDeveloperTools = true;
Engine.debugMenuShow = false;
const stage1 = new Engine.Stage(
    "Stage1",
    document.body,
    "/MapData/Map.json"
);
await stage1.ready;

const stage2 = new Engine.Stage(
    "Stage2",
    document.body,
    "/MapData/Map(0).json"
);
await stage2.ready;

Engine.DebugMenu.WaterMrk(
    "/Media/WaterMark/WaterMark1.png",
    "Developed By"
);

Engine.Page.SetTitle("BallRun", true);
Engine.Page.SetTabIcon(true);



let player = new Engine.Entity(
    "Entity1",
    false,
    ["30px", "30px"],
    [110, 100],
    stage1
);

let enemy = new Engine.Entity(
    "Entity2",
    true,
    ["30px", "30px"],
    [200, 200],
    stage1
);
new Engine.Geometry.Polygon("Square", stage1, [[50, 60], [50, 100], [90, 100], [90, 60]], 10);
let PlayerLine = new Engine.Geometry.Line("justLine", stage1, [1, 1], [player.X, player.Y], 10);
Engine.SetEngineLoop(() => {
    PlayerLine.ChangePosition([0, 0], [player.X, player.Y])
});
new Engine.DebugMenu.DebugEle(PlayerLine.Line, 0.7)
player.AllotControl(15);
enemy.AllotControl(10)
enemy.AddCollisionDetection();
enemy.AddCollisionBehavior(`.Entity[name='Entity1']`)
player.AddCollisionDetection();
player.AddCollisionBehavior(`.Tile[data-type = "1"]`);

enemy.Entity.classList.add("Enemy");
player.AddCollisionBehavior(`.Enemy`);

Engine.DebugMenu.AddDebugIndicator("KeyPress", () => { return Engine.keyPress });
Engine.DebugMenu.AddDebugIndicator("Player Cords", () => { return `${player.X},${player.Y}` });;
Engine.DebugMenu.AddDebugIndicator("Distance", () => { return PlayerLine.length });
Engine.DebugMenu.AddDebugIndicator("Collide Top", () => { return player.moveList.Up });
Engine.DebugMenu.AddDebugIndicator("Collide Bottom", () => { return player.moveList.Down });
Engine.DebugMenu.AddDebugIndicator("Collide Left", () => { return player.moveList.Left });
Engine.DebugMenu.AddDebugIndicator("Collide Right", () => { return player.moveList.Right });
Engine.DebugMenu.AddDebugIndicator("Forces", () => { return `${Math.round(player.Xforce)},${Math.round(player.Yforce)}` });
Engine.DebugMenu.AddDebugIndicator("MultiPressBtns", () => {
    let str = "";
    Engine.controlKeys.forEach((key) => {
        str += `${key},`
    })
    return str;
});

enemy.MoveBtns.Up = "ArrowUp"
enemy.MoveBtns.Down = "ArrowDown"
enemy.MoveBtns.Left = "ArrowLeft"
enemy.MoveBtns.Right = "ArrowRight"
/*
player.Friction = -0.01;
player.AddForce(1,1);
*/
Engine.SetEngineLoop(() => {
    console.log(Engine.keyPress);
    if (Engine.keyPress == "p") {
        player.UpdateSprite("Media/Sprite/TabCover-removebg-preview.png")
        player.UpdateSize("50px", "50px")
    }

    else {
        if (Engine.keyPress == "n") {
            player.AddCollisionBehavior(`.Tile[data-type = "1"]`);
        }
    }
    if (Engine.keyPress == "m") {
        player.speed = 20
    }

})


//For Stage 2

let Cube = new Engine.Geometry.ThreeDimentionRender.Stucture(stage2, [300, 100], 10000);

Cube.Transform.rotate.X=45
Cube.Transform.rotate.Y=45

let Sides = {
    Top: new Engine.Geometry.ThreeDimentionRender.Plane(Cube, [100, 100],true),
    Left: new Engine.Geometry.ThreeDimentionRender.Plane(Cube, [100, 100],true),
    Right: new Engine.Geometry.ThreeDimentionRender.Plane(Cube, [100, 100],true),
    Front: new Engine.Geometry.ThreeDimentionRender.Plane(Cube, [100, 100],true),
    Bottom: new Engine.Geometry.ThreeDimentionRender.Plane(Cube, [100, 100],true),
    Back: new Engine.Geometry.ThreeDimentionRender.Plane(Cube, [100, 100],true)
}

Sides.Bottom.Transform.translate.Y = 50
Sides.Bottom.Transform.rotate.X =90

Sides.Top.Transform.translate.Y = -50
Sides.Top.Transform.rotate.X =90

Sides.Front.Transform.translate.Z = -50

Sides.Back.Transform.translate.Z = 50

Sides.Left.Transform.rotate.Y = 90;
Sides.Left.Transform.translate.Z = 50;


Sides.Right.Transform.rotate.Y = 90;
Sides.Right.Transform.translate.Z = -50;





const Cylinder = new Engine.Geometry.ThreeDimentionRender.Stucture(
    stage2,
    [100, 100],
    1000
);


const Radius = 50;
const Height = 200;
const Faces = 220;
const Angle = 360 / Faces;

const FaceWidth = 2 * Radius * Math.tan(
    Math.PI / Faces
)+1;

for (let i = 0; i < Faces; i++) {
    const Face = new Engine.Geometry.ThreeDimentionRender.Plane(
        Cylinder,
        [Height, FaceWidth],
        true
    );

    Face.Transform.rotate.Y = i * Angle;
    Face.Transform.translate.Z = Radius;
    Face.Style = "border:none; background-color:red;opacity:1"
}
     

Engine.SetEngineLoop(()=>{
    Cylinder.Transform.rotate.X= Cylinder.Transform.rotate.X  + 1
})
