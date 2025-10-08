type Point = number;
type Distance = number;
type Angle = number;
type Position = { x: Point; y: Point };
enum CarriageState {
    UP,
    DOWN
}
enum LineColor {
    BLACK = "чёрный",
    RED = "красный",
    GREEN = "зелёный"
}
interface Logger {
    log(message: string): void;
}
class LogToConsole implements Logger {
    log(message: string): void {
    console.log(message);
    }
}
class Plotter {
    private position: Position;
    private angle: Angle;
    private color: LineColor;
    private carriageState: CarriageState;
    private logger: Logger;
    constructor(logger: Logger, position: Position = { x: 0, y: 0 }, angle: Angle = 0, color: LineColor = LineColor.BLACK, carriageState: CarriageState = CarriageState.UP) {
    this.logger = logger;
    this.position = position;
    this.angle = angle;
    this.color = color;
    this.carriageState = carriageState;
    }
    private drawLine(from: Position, to: Position): void {
    this.logger.log(`...Чертим линию из (${from.x}, ${from.y}) в (${to.x}, ${to.y}) используя ${this.color} цвет.`);
    }
    private calcNewPosition(distance: Distance): Position {
    const angleInRads = this.angle * (Math.PI / 180.0);
    const x = this.position.x + distance * Math.cos(angleInRads);
    const y = this.position.y + distance * Math.sin(angleInRads);
    return { x: Math.round(x), y: Math.round(y) };
    }
    move(distance: Distance): void {
    const newPosition = this.calcNewPosition(distance);
    if (this.carriageState === CarriageState.DOWN) {
        this.drawLine(this.position, newPosition);
    } else {
        this.logger.log(`Передвигаем на ${distance} от точки (${this.position.x}, ${this.position.y})`);
    }
    this.position = newPosition;
    }
    turn(angle: Angle): void {
    this.logger.log(`Поворачиваем на ${angle} градусов`);
    this.angle = (this.angle + angle) % 360;
    }
    carriageUp(): void {
    this.logger.log("Поднимаем каретку");
    this.carriageState = CarriageState.UP;
    }
    carriageDown(): void {
    this.logger.log("Опускаем каретку");
    this.carriageState = CarriageState.DOWN;
    }
    setColor(color: LineColor): void {
    this.logger.log(`Устанавливаем ${color} цвет линии.`);
    this.color = color;
    }
    setPosition(position: Position): void {
    this.logger.log(`Устанавливаем позицию каретки в (${position.x}, ${position.y}).`);
    this.position = position;
    }
}
function drawTriangle(plt: Plotter, size: Distance): void {
    plt.setColor(LineColor.GREEN);
    for (let i = 0; i < 3; ++i) {
    plt.carriageDown();
    plt.move(size);
    plt.carriageUp();
    plt.turn(120.0);
    }
    }
const logger = new LogToConsole();
const plotter = new Plotter(logger);
drawTriangle(plotter, 100.0);
