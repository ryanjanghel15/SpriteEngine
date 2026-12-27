//Starting Inicalization//
const debugMenu = document.createElement("div")
debugMenu.setAttribute("id", "debugMenu");
debugMenu.style.cssText = "position: fixed;z-index: 100;top:0px;color: white;height: 100vh;width: 100vw;pointer-events: none;"
document.body.appendChild(debugMenu);


//JUst Vatribles 👍//
let debugMenuShow = false;
let keyPress = "";
let controlKeys = []
let AllotControlanimationId = null;
let EngineLoopList = [];
let DisplayedWarn = false;
let AllotDeveloperTools = true;


// Function Area //
function IncializeGame() {
    debugMenuShow = false;
    DebugMenu.Show();
    keyPress = "";
    EngineLoopList = []


}

function DiffOf(a, b) {
    return Math.max(a, b) - Math.min(a, b)
}


function SetEngineLoop(func) {
    EngineLoopList.push(func);
}

function EngineLoop() {
    EngineLoopList.forEach(func => {
        func()
    })
    requestAnimationFrame(EngineLoop)
}

function RetainControl() {
    if (AllotControlanimationId !== null) {
        cancelAnimationFrame(AllotControlanimationId);
        AllotControlanimationId = null;
    }
}


// Key Detection
addEventListener("keydown", (e) => {
    e.preventDefault();
    keyPress = e.key
    if (e.key)
        switch (e.key) {
            case "`":
                debugMenuShow = !debugMenuShow;
                DebugMenu.Show();
                break;
            case "Control":
                document.querySelectorAll(".DebugInicator").forEach((e) => {
                    if (e.classList.contains("VisablityElement")) return;
                    e.style.opacity = 0;
                })
                break;
            case "Insert":
                document.querySelectorAll(".tileDataIndicator").forEach((Ele) => {
                    Ele.style.opacity = 0;
                })
                document.querySelectorAll(".DebugEle").forEach((Ele) => {
                    Ele.style.opacity = 0;
                })
                document.querySelectorAll(".collisionBox").forEach((box) => {
                    box.style.opacity = 0;
                })
                document.querySelectorAll(".StageLable").forEach((ele) => {
                    ele.style.opacity = 0;
                })
                document.querySelectorAll(".Point").forEach((e) => { e.style.backgroundColor = "black" })
                break;
        }

});
document.addEventListener("keyup", (e) => { keyPress = ""; e.preventDefault(); })
window.addEventListener("keydown", (e) => {
    e.preventDefault();
    if (!controlKeys.includes(e.key)) {
        controlKeys.push(e.key);
    }
});

window.addEventListener("keyup", (e) => {
    e.preventDefault();
    const index = controlKeys.indexOf(e.key);
    if (index !== -1) {
        controlKeys.splice(index, 1);
    }
    switch (e.key) {
        case "Control":
            document.querySelectorAll(".DebugInicator").forEach((e) => {
                e.style.opacity = 1;
            })
            break;
        case "Insert":
            if (debugMenuShow) {
                document.querySelectorAll(".tileDataIndicator").forEach((Ele) => {
                    Ele.style.opacity = 1;
                })
                document.querySelectorAll(".DebugEle").forEach((Ele) => {
                    Ele.style.opacity = Ele.dataset.opacval;
                })
                document.querySelectorAll(".collisionBox").forEach((box) => {
                    box.style.opacity = 0.4;
                })
                document.querySelectorAll(".StageLable").forEach((ele) => {
                    ele.style.opacity = 1
                })
                document.querySelectorAll(".Point").forEach((e) => {
                    e.style.backgroundColor = "red"
                })
            }
            break;
    }
});
//
class Page {
    static async SetFont(Name, URL) {
        if (this.UsingFont) { document.fonts.delete(this.UsingFont); }
        let Font = new FontFace(Name, `url(${URL})`);
        document.fonts.add(Font);
        await Font.load();
        document.body.style.fontFamily = Name;
        this.UsingFont = Font;
    }
    static SetTitle(Title, SubAdd) {
        document.title = `${SubAdd ? "SpriteEngine | " : ""}${Title}`;
    }
    static SetTabIcon(url) {

        let LinkEle = document.createElement("link");
        LinkEle.setAttribute("rel", "icon");
        if (typeof url == "boolean" && url) {
            LinkEle.setAttribute("href", "https://cdn.jsdelivr.net/gh/ryanjanghel15/SpriteEngine@main/Media/Sprite/TabCover-removebg-preview.png");
        }
        else {
            LinkEle.setAttribute("href", url);
        }
        document.head.appendChild(LinkEle);
    }
}
class DebugMenu {
    static WaterMrkEle;
    static DebugEle = class DebugEle {
        constructor(Ele, Opacity) {
            Ele.classList.add("DebugEle")
            Ele.dataset.opacval = Opacity;
            Ele.style.opacity = 0;
        }
    }
    static Show() {
        if (debugMenuShow && AllotDeveloperTools) {
            debugMenu.style.opacity = 1;
            document.querySelectorAll(".tileDataIndicator").forEach(tile => {
                tile.style.opacity = 1;
            })
            document.querySelectorAll(".collisionBoxEle").forEach((box) => {
                box.style.opacity = 1;
            })
            document.querySelectorAll(".collisionBox").forEach((box) => {
                box.style.opacity = 0.4;
            })
            document.querySelectorAll(".DebugEle").forEach((Ele) => {
                Ele.style.opacity = Ele.dataset.opacval;
            })
            document.querySelectorAll(".Point").forEach((e) => {
                e.style.backgroundColor = "red"
            })
            document.querySelectorAll(".StageLable").forEach((ele) => {
                ele.style.opacity = 1
            })
        }
        else {
            debugMenu.style.opacity = 0;
            document.querySelectorAll(".tileDataIndicator").forEach(tile => {
                tile.style.opacity = 0;
            })
            document.querySelectorAll(".collisionBoxEle").forEach((box) => {
                box.style.opacity = 0;
            })
            document.querySelectorAll(".collisionBox").forEach((box) => {
                box.style.opacity = 0;
            })
            document.querySelectorAll(".DebugEle").forEach((Ele) => {
                Ele.style.opacity = 0;
            })
            document.querySelectorAll(".Point").forEach((e) => {
                e.style.backgroundColor = "black"
            })
            document.querySelectorAll(".StageLable").forEach((ele) => {
                ele.style.opacity = 0
            })
        }


    }

    static WaterMrk(url, msg) {
        DebugMenu.WaterMrkEle = document.createElement("div")
        DebugMenu.WaterMrkEle.setAttribute("id", "WaterMrkIndiacator")
        DebugMenu.WaterMrkEle.innerHTML = `<p style="margin:0px;">${msg}</p> <img style="height:40vh;" src="${url}" id="WaterMrkIndiacatorImg">`
        DebugMenu.WaterMrkEle.style.cssText = "position: absolute;bottom: 3%;right: 3%;height: auto;width:auto;display: flex;background-color: rgba(0, 0, 0, 0.325);flex-direction: column;gap:0px; margin:0px;font-size:130%"
        debugMenu.appendChild(DebugMenu.WaterMrkEle)
    }
    static SetWaterMrk(url, msg) {
        DebugMenu.WaterMrkEle.innerHTML = `<p style="margin:0px";>${msg}</p> <img style="height:40vh;" src="${url}" id="WaterMrkIndiacatorImg">`
    }
    static AddDebugIndicator(DisplayTitle, Value, Visablity) {
        let PEle = document.createElement("p");
        PEle.style.cssText = "color: white; background-color: rgba(0, 0, 0, 0.33);display:inline-block;"
        PEle.setAttribute("id", `${DisplayTitle}`);
        PEle.classList.add("DebugInicator")
        debugMenu.appendChild(PEle);
        debugMenu.appendChild(document.createElement("br"));
        PEle.style.marginInlineStart = "10px"
        if (Visablity) {
            PEle.classList.add("VisablityElement")
        }
        SetEngineLoop(() => {
            PEle.textContent = " " + DisplayTitle + ":" + Value()
        })
    }
}

class Stage {
    constructor(Name, AppendedElement, url) {
        this.Name = Name;
        this.AppendedElement = AppendedElement;
        this.MapData = null;
        this.EntityLayer
        this.PlotLayer
        this.OtherLayer
        this.Lable


        this.stage = document.createElement("div");
        this.stage.classList.add("Stage");
        this.stage.setAttribute("name", this.Name);

        AppendedElement.appendChild(this.stage);

        this.ready = this.LoadMap(url);
    }

    async LoadMap(url) {
        this.MapData = await Stage.LoadMapData(url);
        this.BuildMap(this.MapData);
    }
    BuildMap(placeholder) {
        this.stage.style.width = `${placeholder.stageDimentions[0]}`;
        this.stage.style.height = `${placeholder.stageDimentions[1]}`;
        this.stage.style.position = "relative"
        //
        this.EntityLayer = document.createElement("div")


        this.EntityLayer.classList.add("EntityLayer")
        this.EntityLayer.style.cssText = " position: absolute;top: 0;left: 0;width: 100%;height: 100%;z-index: 10;"
        this.EntityLayer.style.position = "absolute"
        this.EntityLayer.style.width = `${placeholder.stageDimentions[0]}`;
        this.EntityLayer.style.height = `${placeholder.stageDimentions[1]}`;
        this.stage.appendChild(this.EntityLayer);
        //
        this.OtherLayer = document.createElement("div")
        this.OtherLayer.classList.add("OtherLayer")
        this.OtherLayer.style.zIndex = 10;
        this.OtherLayer.style.position = "absolute"
        this.OtherLayer.style.width = `${placeholder.stageDimentions[0]}`;
        this.OtherLayer.style.height = `${placeholder.stageDimentions[1]}`;
        this.stage.appendChild(this.OtherLayer);
        if (placeholder.plot != false) {
            this.PlotLayer = document.createElement("div")
            this.PlotLayer.style.position = "absolute"
            this.PlotLayer.classList.add("PlotLayer")
            this.PlotLayer.style.display = "grid";
            this.PlotLayer.style.gridTemplateColumns =
                `repeat(${placeholder.XtoYratio[0]}, 1fr)`;

            this.PlotLayer.style.gridTemplateRows =
                `repeat(${placeholder.XtoYratio[1]}, 1fr)`;

            placeholder.plot.forEach(Plot => {
                const tile = document.createElement("div");
                const tileDataIndicator = document.createElement("p");
                tile.classList.add("Tile")
                tile.style.cssText = "width: 100%;height: 100%;box-sizing: border-box;margin: 0;padding: 0;"
                tile.dataset.type = Plot;
                Object.keys(placeholder.plotColor).forEach((k) => {
                    if (k == Plot) {
                        tile.style.backgroundColor = placeholder.plotColor[k];
                    }
                })

                tileDataIndicator.classList.add("tileDataIndicator");
                tileDataIndicator.textContent = Plot;

                tile.appendChild(tileDataIndicator);
                this.PlotLayer.appendChild(tile);
                tileDataIndicator.style.opacity = 0;
            });
            this.PlotLayer.style.width = `${placeholder.stageDimentions[0]}`;
            this.PlotLayer.style.height = `${placeholder.stageDimentions[1]}`;
            this.PlotLayer.style.top = "0px";
            this.PlotLayer.style.left = "0px";
            this.PlotLayer.style.zIndex = 1;
            //
            this.Lable = document.createElement("div");
            this.OtherLayer.appendChild(this.Lable)
            this.Lable.style.opacity = 0;
            this.Lable.classList.add("StageLable")
            this.Lable.setAttribute("name", placeholder.NameOfMap)
            this.Lable.style.width = "auto";
            this.Lable.style.height = "auto";
            this.Lable.textContent = placeholder.NameOfMap
            this.Lable.style.color = "white"
            this.Lable.style.position = "absolute"
            this.Lable.style.backgroundColor = "black"
            this.Lable.style.left = `${this.stage.offsetWidth - this.Lable.offsetWidth}px`
            this.Lable.style.top = `${this.stage.offsetHeight - this.Lable.offsetHeight}px`
            this.stage.appendChild(this.PlotLayer)
            this.stage.style.cssText += `; ${placeholder.Style}`
        }

    }
    static async LoadMapData(url) {

        const response = await fetch(url);
        const data = await response.json();

        // plot can either be false or an array
        if (data.plot !== false && !Array.isArray(data.plot)) {
            throw new Error("Error In Map Data: plot must be false or an array");
        }

        // If plot is an array, validate its size
        if (
            Array.isArray(data.plot) &&
            data.XtoYratio[0] * data.XtoYratio[1] !== data.plot.length
        ) {
            throw new Error("Error In Map Data: plot size does not match XtoYratio");
        }

        return data;
    }
}
class Geometry {
    static Line = class Line {
        constructor(Name, Stage, [x1, y1], [x2, y2], width) {
            this.Name = Name;
            this.Stage = Stage;
            this.Line;
            this.from = [x1, y1];
            this.to = [x2, y2];
            this.width = width;
            this.length;
            this.Line = document.createElement('div');
            this.Line.classList.add("Line")
            this.Line.style.cssText = "transform-origin: left center;"
            this.Line.style.borderRadius = `${this.width / 2}px`
            this.Line.style.backgroundColor = "black"
            this.Line.style.position = "absolute";
            this.ChangePosition(this.from, this.to);
            Stage.OtherLayer.appendChild(this.Line)
            this.Line.setAttribute("name", this.Name)
            this.Line.style.position = "absolute";
            this.Line.style.transformOrigin = "0 50%";
        }
        ChangePosition([x1, y1], [x2, y2]) {
            this.from = [x1, y1];
            this.to = [x2, y2];

            /*Who said CS don't have Math 😭 11 class BTW*/
            this.Line.style.height = `${this.width}px`;
            this.Line.style.width = `${Math.sqrt((DiffOf(x1, x2)) ** 2 + (DiffOf(y1, y2)) ** 2)}px`;
            this.length = Math.sqrt((DiffOf(x1, x2)) ** 2 + (DiffOf(y1, y2)) ** 2);
            let theta = Math.atan(DiffOf(y1, y2) / DiffOf(x1, x2)) * 180 / Math.PI;
            if (y1 > y2) { theta = -theta; }
            if (x1 > x2) { theta = 180 - theta; }
            this.Line.style.rotate = `${theta}deg`;
            this.Line.style.top = `${y1 - this.width / 2}px`;
            this.Line.style.left = `${x1}px`;

        }
    }
    static Point = class Point {
        constructor(Name, stage, [x, y], radius) {
            const point = document.createElement("div");
            this.point = point
            point.setAttribute("name", Name)
            point.style.position = "absolute";
            point.style.width = `${radius}px`;
            point.style.height = `${radius}px`;
            point.classList.add("Point");
            point.style.left = `${x}px`;
            point.style.top = `${y}px`;

            point.style.backgroundColor = "black";
            point.style.borderRadius = "50%";

            stage.OtherLayer.appendChild(point);
        }
    }
    static Polygon = class Polygon {
        constructor(Name, stage, Vertices, width) {
            this.Vertices = Vertices;
            for (let i = 0; i != Vertices.length; ++i) {
                let side = new Geometry.Line(Name, stage, Vertices[i], Vertices[i + 1] != undefined ? Vertices[i + 1] : Vertices[0], width)
                side.Line.classList.add("Side")
                side.Line.style.borderRadius = `${side.width / 2}px`;
                Vertices.forEach(([x, y]) => {
                    let point = new Geometry.Point(Name, stage, [x - width / 2, y - width / 2], width)
                    point.point.classList.add("Vertex")

                });
                side.Line.style.borderRadius = `${width / 2}px`;
            }

        }
    }
    static ThreeDimentionRender = class ThreeDimentionRender {
        static Stucture = class Stucture {
            constructor(stage, [X, Y], pres) {
                this.Origin = [X, Y]
                this.Element = document.createElement("div");
                this.Stage = stage
                this.PrevTransform = {
                    translate: {
                        X: 0,
                        Y: 0,
                        Z: 0
                    },

                    rotate: {
                        X: 0,
                        Y: 0,
                        Z: 0
                    },

                    scale: {
                        X: 1,
                        Y: 1,
                        Z: 1
                    }
                }
                this.Transform = {
                    translate: {
                        X: 0,
                        Y: 0,
                        Z: 0
                    },

                    rotate: {
                        X: 0,
                        Y: 0,
                        Z: 0
                    },

                    scale: {
                        X: 1,
                        Y: 1,
                        Z: 1
                    }
                }
                //
                Engine.SetEngineLoop(() => {
                    if (this.Transform.rotate.X != this.PrevTransform.rotate.X ||
                        this.Transform.rotate.Y != this.PrevTransform.rotate.Y ||
                        this.Transform.rotate.Z != this.PrevTransform.rotate.Z ||

                        this.Transform.translate.X != this.PrevTransform.translate.X ||
                        this.Transform.translate.Y != this.PrevTransform.translate.Y ||
                        this.Transform.translate.Z != this.PrevTransform.translate.Z ||

                        this.Transform.scale.X != this.PrevTransform.scale.X ||
                        this.Transform.scale.Y != this.PrevTransform.scale.Y ||
                        this.Transform.scale.Z != this.PrevTransform.scale.Z) {




                        this.Element.style.transform = `
            translate3d(
                ${this.Transform.translate.X}px,
                ${this.Transform.translate.Y}px,
                ${this.Transform.translate.Z}px
            )
            rotateX(${this.Transform.rotate.X}deg)
            rotateY(${this.Transform.rotate.Y}deg)
            rotateZ(${this.Transform.rotate.Z}deg)
            scale3d(
                ${this.Transform.scale.X},
                ${this.Transform.scale.Y},
                ${this.Transform.scale.Z}
            )
        `;

                        this.PrevTransform = structuredClone(this.Transform);
                    }
                });

                this.Element.style.perspective = `${pres}px`;
                this.Element.style.transformStyle = "preserve-3d";
                this.Element.style.position = "absolute";
                this.Element.style.top = `${X}px`;
                this.Element.style.left = `${Y}px`;
                this.Element.style.height = "fit-content"
                this.Element.style.width = "fit-content"
                this.Stage.EntityLayer.appendChild(this.Element);

            }
            UpdateSize() {
                let maxX = 0;
                let maxY = 0;

                [...this.Element.children].forEach(child => {
                    maxX = Math.max(maxX, child.offsetLeft + child.offsetWidth);
                    maxY = Math.max(maxY, child.offsetTop + child.offsetHeight);
                });

                this.Element.style.width = `${maxX}px`;
                this.Element.style.height = `${maxY}px`;
            }
        }
        
static Plane = class Plane {
    constructor(stuc, [height, width], defalult) {
        this.BelongingStucture = stuc;
        this.Element = document.createElement("div");

        this.Style = "";
        this.PrevStyle = "";

        // Stores the order of transform operations
        this.TransformOrder = [];

        this.TransformChanged = false;

        // Current transform values
        this.Transform = {
            translate: {},
            rotate: {},
            scale: {}
        };

        // Previous transform values
        this.PrevTransform = {
            translate: {
                X: 0, Y: 0, Z: 0
            },
            rotate: {
                X: 0, Y: 0, Z: 0
            },
            scale: {
                X: 1, Y: 1, Z: 1
            }
        };

        // Define tracked properties using getters and setters
        const CreateTrackedGroup = (groupName, properties, defaults, transformName) => {

            properties.forEach(property => {

                let value = defaults[property];

                Object.defineProperty(this.Transform[groupName], property, {
                    enumerable: true,
                    configurable: false,

                    get() {
                        return value;
                    },

                    set: (newValue) => {

                        if (value === newValue) return;

                        value = newValue;

                        // Add the transform type only once
                        if (!this.TransformOrder.includes(transformName)) {
                            this.TransformOrder.push(transformName);
                        }

                        this.TransformChanged = true;
                    }
                });

            });

        };

        CreateTrackedGroup(
    "translate",
    ["X", "Y", "Z"],
    { X: 0, Y: 0, Z: 0 },
    "translate3d"
);

CreateTrackedGroup(
    "scale",
    ["X", "Y", "Z"],
    { X: 1, Y: 1, Z: 1 },
    "scale3d"
);

        // Give each rotation its own transform operation
        ["X", "Y", "Z"].forEach(axis => {

            let value = 0;
            const transformName = `rotate${axis}`;

            Object.defineProperty(this.Transform.rotate, axis, {
                enumerable: true,
                configurable: false,

                get() {
                    return value;
                },

                set: (newValue) => {

                    if (value === newValue) return;

                    value = newValue;

                    if (!this.TransformOrder.includes(transformName)) {
                        this.TransformOrder.push(transformName);
                    }

                    this.TransformChanged = true;
                }
            });

        });

        // Create CSS Typed OM transform components
        this.TransformFunctions = {

            translate3d: () => new CSSTranslate(
                CSS.px(this.Transform.translate.X),
                CSS.px(this.Transform.translate.Y),
                CSS.px(this.Transform.translate.Z)
            ),

            rotateX: () => new CSSRotate(
                1, 0, 0,
                CSS.deg(this.Transform.rotate.X)
            ),

            rotateY: () => new CSSRotate(
                0, 1, 0,
                CSS.deg(this.Transform.rotate.Y)
            ),

            rotateZ: () => new CSSRotate(
                0, 0, 1,
                CSS.deg(this.Transform.rotate.Z)
            ),

            scale3d: () => new CSSScale(
                this.Transform.scale.X,
                this.Transform.scale.Y,
                this.Transform.scale.Z
            )

        };

        // Engine Loop
        Engine.SetEngineLoop(() => {

            // Apply CSS Style only when it changes
            if (
                typeof this.Style === "string" &&
                this.Style !== this.PrevStyle
            ) {
                this.Element.style.cssText += this.Style;
                this.PrevStyle = this.Style;
            }

            // Rebuild transform when values change
            if (this.TransformChanged) {

                const TransformComponents = [];

                this.TransformOrder.forEach(transformName => {

                    const Component =
                        this.TransformFunctions[transformName];

                    if (Component) {
                        TransformComponents.push(Component());
                    }

                });

                // Discard old CSSTransformValue and create a new one
                if (TransformComponents.length > 0) {

                    this.Element.attributeStyleMap.set(
                        "transform",
                        new CSSTransformValue(TransformComponents)
                    );

                } else {
                    this.Element.style.removeProperty("transform");
                }

                // Save current values
                this.PrevTransform = structuredClone({
                    translate: {
                        X: this.Transform.translate.X,
                        Y: this.Transform.translate.Y,
                        Z: this.Transform.translate.Z
                    },
                    rotate: {
                        X: this.Transform.rotate.X,
                        Y: this.Transform.rotate.Y,
                        Z: this.Transform.rotate.Z
                    },
                    scale: {
                        X: this.Transform.scale.X,
                        Y: this.Transform.scale.Y,
                        Z: this.Transform.scale.Z
                    }
                });

                this.TransformChanged = false;
            }

        });

        // Plane styling
        this.Element.style.position = "absolute";
        this.Element.style.height = `${height}px`;
        this.Element.style.width = `${width}px`;

        if (defalult) {
            this.Element.style.backgroundColor = "#0000003d";
            this.Element.style.borderColor = "#000000";
            this.Element.style.borderWidth = "1px";
            this.Element.style.borderStyle = "solid";
        }

        this.BelongingStucture.Element.appendChild(this.Element);

        this.BelongingStucture.UpdateSize();
    }
}


    }


    static DistanceOfEle() { }
}
class Entity {
    static EntityList = [];
    constructor(Name, Sprite, Size, Pose, Stage) {
        this.Name = Name
        this.Entity
        this.Sprite;
        this.Size = Size;
        this.position = Pose
        this.speed = 10;
        this.Friction = 0;
        this.X //READ ONLY
        this.Y //READ ONLY
        this.DeltaX //Calc & Read ONLY
        this.DeltaY //Calc & Read ONLY
        this.Stage = Stage.stage
        this.StageObj = Stage
        this.Xforce = 0
        this.Yforce = 0
        this.collisionBox = {
            TopCollisionBox: null,
            BottomCollisionBox: null,
            LeftCollisionBox: null,
            RightCollisionBox: null,
            TopLeftCollisionBox: null,
            TopRightCollisionBox: null,
            BottomLeftCollisionBox: null,
            BottomRightCollisionBox: null,
        }
        this.MoveBtns = {
            Up: "w",
            Down: "s",
            Left: "a",
            Right: "d",
        }
        this.moveList = {
            Up: true,
            Down: true,
            Left: true,
            Right: true,
        };
        this.DetectCollisionList = []
        this.ColliderData = {
            top: [],
            bottom: [],
            left: [],
            right: [],
            topLeft: [],
            topRight: [],
            bottomLeft: [],
            bottomRight: []

        };
        this.Move = {
            Up: true,
            Down: true,
            Left: true,
            Right: true,
        }
        this.RequestRetainControl = false;
        let EntityEle = document.createElement("div");
        EntityEle.classList.add("Entity");
        EntityEle.style.position = "absolute";
        EntityEle.setAttribute("name", this.Name);

        this.StageObj.EntityLayer.appendChild(EntityEle);
        this.Entity = EntityEle
        this.UpdateSprite(Sprite);
        this.Entity.style.left = `${this.position[0]}px`
        this.Entity.style.top = `${this.position[1]}px`
        this.X = this.Entity.offsetLeft
        this.Y = this.Entity.offsetTop
        this.UpdateCoordinates()
        SetEngineLoop(() => { this.CollisionLoop() });
        this.ForceLoop()
        Entity.EntityList.push(this)
    }

    UpdateSprite(Sprite) {
        this.Sprite = Sprite;
        this.Entity.innerHTML = ""
        this.Entity.style.borderRadius = "0%"
        this.Entity.style.backgroundColor = "";
        if (typeof this.Sprite === "string") {
            let sprite = document.createElement("img");
            sprite.setAttribute("name", this.Name);
            sprite.setAttribute("src", this.Sprite);
            this.Entity.appendChild(sprite);
        }
        else if (typeof this.Sprite === "boolean") {
            if (this.Sprite) {
                this.Entity.style.backgroundColor = "red"
            }
            else {
                this.Entity.style.backgroundColor = "red"
                this.Entity.style.borderRadius = "100%"
            }
        }
        this.UpdateSize(this.Size[0], this.Size[1])
    }
    UpdateSize(Width, Height) {
        if (typeof this.Sprite === "string") {
            let sprite = document.querySelector(`img[name='${this.Name}']`);
            sprite.style.width = Width;
            sprite.style.height = Height;
        }
        this.Entity.style.width = Width;
        this.Entity.style.height = Height;
        this.Size = [Width, Height]
    }
    UpdatePosition(Xfunc, Yfunc) {
        this.Entity.style.left = `${Xfunc()}px`;
        this.Entity.style.top = `${Yfunc()}px`;
        this.X = `${Xfunc()}px`;
        this.Y = `${Yfunc()}px`

    }
    UpdateCoordinates() {
        this.X = this.Entity.offsetLeft;
        this.Y = this.Entity.offsetTop;
        requestAnimationFrame(() => this.UpdateCoordinates());
    }
    AllotControl(speed) {
        this.speed = speed
        SetEngineLoop(() => {
            if (!this.RequestRetainControl) {
                let player = this.Entity
                let playerSpeed = this.speed;
                let playerX = player.offsetLeft
                let playerY = player.offsetTop

                if (controlKeys.length > 1) {
                    playerSpeed = speed / Math.sqrt(2)
                }
                else {
                    playerSpeed = this.speed
                }
                if (controlKeys.includes(this.MoveBtns.Up) && playerY >= playerSpeed && !controlKeys.includes(this.MoveBtns.Down) && this.moveList.Up && this.Move.Up) {
                    playerY -= playerSpeed;
                }
                if (controlKeys.includes(this.MoveBtns.Down) && playerY <= (this.Stage.offsetHeight - this.Entity.offsetHeight) && !controlKeys.includes(this.MoveBtns.Up) && this.moveList.Down && this.Move.Down) {
                    playerY += playerSpeed;
                }
                if (controlKeys.includes(this.MoveBtns.Left) && playerX >= playerSpeed && !controlKeys.includes(this.MoveBtns.Right) && this.moveList.Left && this.Move.Left) {
                    playerX -= playerSpeed;
                }
                if (controlKeys.includes(this.MoveBtns.Right) && playerX <= (this.Stage.offsetWidth - this.Entity.offsetWidth) && !controlKeys.includes(this.MoveBtns.Left) && this.moveList.Right && this.Move.Right) {
                    playerX += playerSpeed;
                }
                //
                if (playerY <= playerSpeed && controlKeys.includes(this.MoveBtns.Up)) {
                    playerY = 0
                }
                if (controlKeys.includes(this.MoveBtns.Down) && playerY >= (this.Stage.offsetHeight - this.Entity.offsetHeight)) {
                    playerY = this.Stage.clientHeight - this.Entity.offsetHeight;
                }
                if (controlKeys.includes(this.MoveBtns.Left) && playerX <= playerSpeed) {
                    playerX = 0;
                }
                if (controlKeys.includes(this.MoveBtns.Right) && playerX >= (this.Stage.offsetWidth - this.Entity.offsetWidth)) {
                    playerX = this.Stage.clientWidth - this.Entity.clientWidth;
                }
                //
                if (!this.moveList.Up && !controlKeys.includes(this.MoveBtns.Down) && controlKeys.includes(this.MoveBtns.Up)) {
                    playerY = this.ColliderData.top.at(-1).offsetTop + this.ColliderData.top[0].offsetHeight + 0
                }
                if (!this.moveList.Down && !controlKeys.includes(this.MoveBtns.Up) && controlKeys.includes(this.MoveBtns.Down)) {
                    playerY = this.ColliderData.bottom[0].offsetTop - this.Entity.offsetHeight - 0
                }
                if (!this.moveList.Left && !controlKeys.includes(this.MoveBtns.Right) && controlKeys.includes(this.MoveBtns.Left)) {
                    playerX = this.ColliderData.left.at(-1).offsetLeft + this.ColliderData.left[0].offsetWidth + 0
                }
                if (!this.moveList.Right && !controlKeys.includes(this.MoveBtns.Left) && controlKeys.includes(this.MoveBtns.Right)) {
                    playerX = this.ColliderData.right[0].offsetLeft - this.Entity.offsetWidth - 0
                }

                player.style.top = playerY + "px"
                player.style.left = playerX + "px"
            }
        })

    }
    RetainControl() {
        this.RequestRetainControl = true
    }
    ResumeControl() {
        this.RequestRetainControl = false
    }
    AddCollisionDetection() {
        const CollisionDataList = ["top", "bottom", "left", "right", "topLeft", "topRight", "bottomLeft", "bottomRight"]
        CollisionDataList.forEach((listData) => {
            let Box = document.createElement('div');
            Box.style.pointerEvents = "none";
            Box.classList.add("collisionBox");
            Box.dataset.forentity = this.Name;
            Box.dataset.collisionside = listData;
            this.StageObj.EntityLayer.appendChild(Box);
            Box.style.opacity = 0
        });
        this.UpdataCollisionBox()

    }
    AddCollisionBehavior(Collider) {
        if (!this.DetectCollisionList.includes(Collider)) {
            this.DetectCollisionList.push(Collider);
            console.log(...this.DetectCollisionList)
        }
    }
    RetainCollisionBehavior(Collider) {
        if (this.DetectCollisionList.indexOf(Collider) !== -1) {
            this.DetectCollisionList.splice(this.DetectCollisionList.indexOf(Collider), 1)
        }
    }
    CollisionLoop() {
        this.moveList = {
            Up: true,
            Down: true,
            Left: true,
            Right: true
        };
        this.ColliderData = {
            top: [],
            bottom: [],
            left: [],
            right: [],
            topLeft: [],
            topRight: [],
            bottomLeft: [],
            bottomRight: []

        };
        let AllcollisionBox = document.querySelectorAll(`.collisionBox[data-forentity="${this.Name}"]`);
        AllcollisionBox.forEach((Box) => {
            switch (Box.dataset.collisionside) {

                // TOP
                case "top":
                    Box.style.backgroundColor = "red"
                    break;

                // BOTTOM
                case "bottom":
                    Box.style.backgroundColor = "red"
                    break;

                // LEFT
                case "left":
                    Box.style.backgroundColor = "red"
                    break;

                // RIGHT
                case "right":
                    Box.style.backgroundColor = "red"
                    break;

                // TOP LEFT
                case "topLeft":
                    Box.style.backgroundColor = "yellow"

                    break;

                // TOP RIGHT
                case "topRight":
                    Box.style.backgroundColor = "yellow"

                    break;

                // BOTTOM LEFT
                case "bottomLeft":
                    Box.style.backgroundColor = "yellow"

                    break;
                // BOTTOM RIGHT
                case "bottomRight":
                    Box.style.backgroundColor = "yellow"
                    break;
            }
            this.DetectCollisionList.forEach((Data) => {
                document.querySelectorAll(`${Data}`).forEach((BoxB) => {
                    if (
                        (Box.getBoundingClientRect().left) < BoxB.getBoundingClientRect().right &&
                        Box.getBoundingClientRect().right > BoxB.getBoundingClientRect().left &&
                        Box.getBoundingClientRect().top < BoxB.getBoundingClientRect().bottom &&
                        Box.getBoundingClientRect().bottom > BoxB.getBoundingClientRect().top
                    ) {
                        this.ColliderData[Box.dataset.collisionside].push(BoxB);
                        //console.log(this.ColliderData);
                        //console.log("/")
                        Box.style.backgroundColor = "purple"
                        switch (Box.dataset.collisionside) {

                            case "top":
                                this.moveList.Up = false;
                                break;

                            case "bottom":
                                this.moveList.Down = false;
                                break;

                            case "left":
                                this.moveList.Left = false;
                                break;

                            case "right":
                                this.moveList.Right = false;
                                break;
                        }

                    }
                })
            })
        })
    }
    UpdataCollisionBox() {

        let AllcollisionBox =
            document.querySelectorAll(
                `.collisionBox[data-forentity="${this.Name}"]`
            );

        AllcollisionBox.forEach((ele) => {
            //Long.... Yet EZ. 🛠️
            switch (ele.dataset.collisionside) {

                // TOP
                case "top": {
                    const yDistance = Math.max(this.speed, Math.abs(this.Yforce));

                    ele.style.top = `${this.Entity.offsetTop - yDistance}px`;
                    ele.style.left = `${this.Entity.offsetLeft}px`;
                    ele.style.width = `${this.Entity.offsetWidth}px`;
                    ele.style.height = `${yDistance}px`;
                    ele.style.position = "absolute";

                    break;
                }


                // BOTTOM
                case "bottom": {
                    const yDistance = Math.max(this.speed, Math.abs(this.Yforce));

                    ele.style.top = `${this.Entity.offsetTop + this.Entity.offsetHeight}px`;
                    ele.style.left = `${this.Entity.offsetLeft}px`;
                    ele.style.width = `${this.Entity.offsetWidth}px`;
                    ele.style.height = `${yDistance}px`;
                    ele.style.position = "absolute";

                    break;
                }


                // LEFT
                case "left": {
                    const xDistance = Math.max(this.speed, Math.abs(this.Xforce));

                    ele.style.top = `${this.Entity.offsetTop + 1}px`;
                    ele.style.left = `${this.Entity.offsetLeft - xDistance}px`;
                    ele.style.width = `${xDistance}px`;
                    ele.style.height = `${this.Entity.offsetHeight - 2}px`;
                    ele.style.position = "absolute";

                    break;
                }


                // RIGHT
                case "right": {
                    const xDistance = Math.max(this.speed, Math.abs(this.Xforce));

                    ele.style.top = `${this.Entity.offsetTop + 1}px`;
                    ele.style.left = `${this.Entity.offsetLeft + this.Entity.offsetWidth}px`;
                    ele.style.width = `${xDistance}px`;
                    ele.style.height = `${this.Entity.offsetHeight - 2}px`;
                    ele.style.position = "absolute";

                    break;
                }


                // TOP LEFT
                case "topLeft": {
                    const xDistance = Math.max(this.speed, Math.abs(this.Xforce));
                    const yDistance = Math.max(this.speed, Math.abs(this.Yforce));

                    ele.style.top = `${this.Entity.offsetTop - yDistance}px`;
                    ele.style.left = `${this.Entity.offsetLeft - xDistance}px`;
                    ele.style.width = `${xDistance}px`;
                    ele.style.height = `${yDistance}px`;
                    ele.style.position = "absolute";

                    break;
                }


                // TOP RIGHT
                case "topRight": {
                    const xDistance = Math.max(this.speed, Math.abs(this.Xforce));
                    const yDistance = Math.max(this.speed, Math.abs(this.Yforce));

                    ele.style.top = `${this.Entity.offsetTop - yDistance}px`;
                    ele.style.left = `${this.Entity.offsetLeft + this.Entity.offsetWidth}px`;
                    ele.style.width = `${xDistance}px`;
                    ele.style.height = `${yDistance}px`;
                    ele.style.position = "absolute";

                    break;
                }


                // BOTTOM LEFT
                case "bottomLeft": {
                    const xDistance = Math.max(this.speed, Math.abs(this.Xforce));
                    const yDistance = Math.max(this.speed, Math.abs(this.Yforce));

                    ele.style.top = `${this.Entity.offsetTop + this.Entity.offsetHeight}px`;
                    ele.style.left = `${this.Entity.offsetLeft - xDistance}px`;
                    ele.style.width = `${xDistance}px`;
                    ele.style.height = `${yDistance}px`;
                    ele.style.position = "absolute";

                    break;
                }


                // BOTTOM RIGHT
                case "bottomRight": {
                    const xDistance = Math.max(this.speed, Math.abs(this.Xforce));
                    const yDistance = Math.max(this.speed, Math.abs(this.Yforce));

                    ele.style.top = `${this.Entity.offsetTop + this.Entity.offsetHeight}px`;
                    ele.style.left = `${this.Entity.offsetLeft + this.Entity.offsetWidth}px`;
                    ele.style.width = `${xDistance}px`;
                    ele.style.height = `${yDistance}px`;
                    ele.style.position = "absolute";

                    break;
                }
            }


        });

        requestAnimationFrame(() => {
            this.UpdataCollisionBox();
        });
    }
    AddForce(X, Y) {
        this.Xforce += X;
        this.Yforce += Y;
    }
    ForceLoop() {
        SetEngineLoop(() => {

            if (this.Xforce != 0) { this.Xforce -= Math.sign(this.Xforce) * this.Friction; }
            if (this.Yforce != 0) { this.Yforce -= Math.sign(this.Yforce) * this.Friction; }

            const playerX = this.Entity.offsetLeft;
            const playerY = this.Entity.offsetTop;
            //TOOK TOO LONG>>> 🥹
            /*
            if(this.Xforce>0){
                for(let i = 0; i < this.Xforce;  i++){
                    let X2 = i + playerX;
                    let Y2 = (this.Yforce/this.Xforce)* X2 + Math.sign(this.Yforce) == 1?this.Entity.offsetTop:-this.Entity.offsetTop;

                    this.DetectCollisionList.forEach((Data)=>{
                        document.querySelectorAll(`${Data}`).forEach((BoxB)=>{
                            if( BoxB.offsetLeft<X2 &&
                                BoxB.offsetLeft+BoxB.offsetWidth >X2 &&
                                BoxB.offsetTop < Y2 &&
                                BoxB.offsetTop+BoxB.offsetHeight > Y2
                            ){
                                console.log(Data);
                            }
                        })
                    });
                    
                }
                console.log("--")
            }
            else{
                for(let i = -this.Xforce; i < 0;  i--){
                    let X2 = i - playerX;
                    let Y2 = (this.Yforce/this.Xforce)* X2 + Math.sign(this.Yforce) == 1?this.Entity.offsetTop:-this.Entity.offsetTop;

                    this.DetectCollisionList.forEach((Data)=>{
                                console.log("hello")
                        document.querySelectorAll(`${Data}`).forEach((BoxB)=>{
                            if( BoxB.offsetLeft<X2 &&
                                BoxB.offsetLeft+BoxB.offsetWidth >X2 &&
                                BoxB.offsetTop < Y2 &&
                                BoxB.offsetTop+BoxB.offsetHeight > Y2
                            ){
                                console.log(Data);
                            }
                        })
                    });
                    
                }
                console.log("--")
            }
            console.log("***")
            */

            if ((!this.moveList.Left || playerX <= 0) && Math.sign(this.Xforce) == -1) {
                this.Xforce *= -1
            }
            if ((!this.moveList.Right || playerX + this.Entity.offsetWidth >= this.Stage.offsetWidth) && Math.sign(this.Xforce) == 1) {
                this.Xforce *= -1
            }

            if ((!this.moveList.Up || playerY <= 0) && Math.sign(this.Yforce) == -1) {
                this.Yforce *= -1
            }

            if ((!this.moveList.Down || playerY + this.Entity.offsetHeight >= this.Stage.offsetHeight) && Math.sign(this.Yforce) == 1) {
                this.Yforce *= -1
            }
            this.Entity.style.left =
                `${playerX + this.Xforce}px`;

            this.Entity.style.top =
                `${playerY + this.Yforce}px`;
        })
    }
}
SetEngineLoop(() => {
    if (!Engine.ExperimentalPrtection || DisplayedWarn) { return; }

    Entity.EntityList.forEach((Entities) => {
        if (
            Math.abs(Entities.Xforce) >= 90 ||
            Math.abs(Entities.Yforce) >= 90 ||
            Entities.speed >= 90
        ) {
            window.alert(`Warning! The simulation You are trying to replicate contains unusually high magnitude of physical quantities and the Engine is not advance and may result in inaccurate or unstable physics behavior. We will try to make a better solution for this isssue. 🫡`)
            DisplayedWarn = true;
        }

    });
});

//Pointer Data Inidcator//...?
let PointerDataEle = document.createElement("div");
PointerDataEle.style.cssText = "position: fixed;pointer-events: none;height: auto;width: auto; background-color: black;"
PointerDataEle.setAttribute("id", "PointerDataEle")
debugMenu.appendChild(PointerDataEle)
document.addEventListener("mousemove", (e) => {
    e.preventDefault();
    PointerDataEle.style.top = `${e.clientY + 10}px`
    PointerDataEle.style.left = `${e.clientX + 10}px`
    if (!e.target.closest("#debugMenu") && e.target.closest(".Stage")) {
        PointerDataEle.textContent = `${e.target.className == "OtherLayer" ? "" : e.target.className}${e.target.className == "OtherLayer" ? "" : ":"} ${e.target.className == "OtherLayer" ? "" : e.target.id || e.target.getAttribute("name")}`
    }
    else {
        PointerDataEle.textContent = ""
    }
    if (!e.target.closest("#debugMenu")) {

        for (const EntityObj of Entity.EntityList) {

            const rect = EntityObj.Entity.getBoundingClientRect();

            if (
                e.clientX >= rect.left &&
                e.clientX <= rect.right &&
                e.clientY >= rect.top &&
                e.clientY <= rect.bottom
            ) {
                PointerDataEle.textContent = `Entity: ${EntityObj.Entity.getAttribute("name")} ${EntityObj.StageObj.Name}`
                break;
            }
        }
    }
    else {
        PointerDataEle.textContent = ""
    }
})

//Export Functions🫡 //
export const Engine = {
    ExperimentalPrtection: true,
    IncializeGame,
    RetainControl,
    SetEngineLoop,
    DiffOf,
    Entity,
    Stage,
    Page,
    DebugMenu,
    Geometry,
    debugMenuShow,
    AllotDeveloperTools,
    get keyPress() {
        return keyPress;
    },
    get controlKeys() {
        return controlKeys;
    },
    set AllotDeveloperTools(value) {
        AllotDeveloperTools = value;
    },

}
EngineLoop();
DebugMenu.AddDebugIndicator("Debug Menu", () => { return "enabled" }, true)

Engine.DebugMenu.Show();
//