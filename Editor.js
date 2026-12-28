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
Engine.DebugMenu.AddDebugIndicator("Player Speed", () => { return player.speed });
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
        player.UpdatePosition(100,200);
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
        [Height, FaceWidth]
    );

    Face.Transform.rotate.Y = i * Angle;
    Face.Transform.translate.Z = Radius;
    Face.Style = "border-bottom: 1px solid black;border-top: 1px solid black; background-color:red;opacity:1"
}
     

Engine.SetEngineLoop(()=>{
    Cylinder.Transform.rotate.X= Cylinder.Transform.rotate.X  + 1
})

// Top circular face
const TopFace = new Engine.Geometry.ThreeDimentionRender.Plane(
    Cylinder,
    [Radius * 2-1, Radius * 2-1],
    true
);
TopFace.Transform.translate.X = -Radius;

TopFace.Transform.translate.Y = -Radius;

TopFace.Transform.rotate.X = 90;

TopFace.Style = `
    border-radius: 50%;
    background-color: red;
    border: black 1px solid;

`;


// Bottom circular face
const BottomFace = new Engine.Geometry.ThreeDimentionRender.Plane(
    Cylinder,
    [Radius * 2-1, Radius * 2-1],
    true
);

BottomFace.Transform.translate.Y = Height - Radius;
BottomFace.Transform.translate.X = -Radius;

BottomFace.Transform.rotate.X = 90;

BottomFace.Style = `
    border-radius: 50%;
    background-color: red;
    border: black 1px solid;
`;

const Cone = new Engine.Geometry.ThreeDimentionRender.Stucture(
    stage2,
    [300, 500],
    1000
);

const Radius2 = 50;
const Height2 = 150;
const Faces2 = 40;

const Angle2 = 360 / Faces2;

// Slant height of the cone
const SlantHeight = Math.sqrt(
    Height2 ** 2 + Radius2 ** 2
)

// Angle required to tilt each triangular face
const TiltAngle = Math.atan(Radius2 / Height2) * 180 / Math.PI;

// Width of each triangular face at the base
const FaceWidth2 = 2 * Radius2 * Math.tan(
    Math.PI / Faces2
);

for (let i = 0; i < Faces2; i++) {

    const Face = new Engine.Geometry.ThreeDimentionRender.Plane(
        Cone,
        [SlantHeight, FaceWidth2],
        false
    );

    // Rotate around the cone
    Face.Transform.rotate.Y = i * Angle2;

    // Tilt the face so its apex reaches the centre
    Face.Transform.rotate.X = TiltAngle;

    // Position the face halfway along its radial depth
    Face.Transform.translate.Z = Radius2 / 2;

    Face.Style = `
        background-color: red;
        clip-path: polygon(0 100%, 40% 0%, 100% 100%);
        border-bottom: 1px solid black;
    `;
}
const ConeSlide = new Engine.Geometry.ThreeDimentionRender.Plane(
        Cone,
        [Radius2*2, Radius2*2],
        false
    );
ConeSlide.Transform.translate.X = -Radius2 +Radius2*0.08;
ConeSlide.Transform.translate.Y = -Radius2-Radius2*0.08;
ConeSlide.Transform.translate.Y += Height2 - 0;
ConeSlide.Transform.rotate.X = 90;
ConeSlide.Style = `
                    border-radius : 100%;
                    background-color: red;
                    border-bottom: 1px solid black;`
Cone.Transform.rotate.X = 23;