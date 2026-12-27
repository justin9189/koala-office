// All project content lives here. Replace the samples with real projects.
// For a real project: set sample:false, add photo:"photos/x.jpg" and code:"https://github.com/..."
const LANES=[
 {id:"all",en:["Everything","All six projects"],zh:["全部","六个项目都在这里"]},
 {id:"pcb",en:["Circuit boards","Schematic, layout, soldering"],zh:["电路板","原理图、布线、焊接"]},
 {id:"mcu",en:["Microcontrollers","Firmware, sensors, control"],zh:["单片机","固件、传感器、控制"]},
 {id:"code",en:["Software","Tools, scripts, test code"],zh:["软件","工具、脚本、测试代码"]}];
const PROJECTS=[
{id:"board",sample:true,lanes:["pcb","mcu"],tags:"STM32, KiCad, C",
 en:{short:"Dev board",name:"Microcontroller dev board",line:"A small four-layer board that breaks out every pin of an STM32 and powers itself from USB-C.",
  why:"A first board teaches the whole chain: choosing parts, drawing the schematic, routing, ordering and bringing it up on the bench.",did:"Schematic and layout, hand assembly, and the first firmware that proves the clock, power and pins all work.",result:"Add one measured result here, such as supply ripple or current draw.",flow:["USB-C 5 V","3.3 V regulator","STM32","Pin headers"]},
 zh:{short:"开发板",name:"单片机开发板",line:"一块四层小板，引出 STM32 的全部引脚，用 USB-C 供电。",
  why:"第一块板子能走完整个流程：选型、画原理图、布线、打样，再到上电调试。",did:"原理图和布线、手工焊接，以及验证时钟、电源和引脚的第一版固件。",result:"这里填一个实测结果，例如电源纹波或工作电流。",flow:["USB-C 5 V","3.3 V 稳压","STM32","排针"]},
 file:"main.c",src:`#include "stm32f4xx.h"

// First sign of life: toggle the LED on PA5.
int main(void) {
  RCC->AHB1ENR |= RCC_AHB1ENR_GPIOAEN;
  GPIOA->MODER = (GPIOA->MODER & ~GPIO_MODER_MODER5)
               | GPIO_MODER_MODER5_0;      // PA5 as output

  while (1) {
    GPIOA->ODR ^= GPIO_ODR_OD5;
    for (volatile uint32_t i = 0; i < 400000; i++) { }
  }
}`},
{id:"scope",sample:true,lanes:["pcb","mcu"],tags:"ADC, DMA, analog front end",
 en:{short:"Oscilloscope",name:"Pocket oscilloscope",line:"A single-channel oscilloscope that samples a signal, finds the trigger point and draws a steady trace.",
  why:"Building the instrument is the quickest way to understand what a real one is telling you.",did:"Input divider and buffer, sampling through DMA, edge trigger and the drawing code.",result:"Add one measured result here, such as usable bandwidth.",flow:["Probe","Buffer","ADC and DMA","Trigger","Display"]},
 zh:{short:"示波器",name:"口袋示波器",line:"单通道示波器：采样信号，找到触发点，画出稳定的波形。",
  why:"想看懂仪器在说什么，最快的办法是自己做一台。",did:"输入分压和缓冲、DMA 采样、边沿触发和绘图代码。",result:"这里填一个实测结果，例如可用带宽。",flow:["探头","缓冲","ADC 与 DMA","触发","显示"]},
 file:"trigger.c",src:`#include <stddef.h>
#include <stdint.h>

// Index of the first rising edge through \`level\`, or -1.
// \`hyst\` keeps noise near the level from firing the trigger.
int find_trigger(const uint16_t *s, size_t n,
                 int level, int hyst) {
  int armed = 0;
  for (size_t i = 0; i < n; i++) {
    if (s[i] < level - hyst) armed = 1;
    else if (armed && s[i] >= level) return (int)i;
  }
  return -1;
}`},
{id:"motor",sample:true,lanes:["pcb","mcu"],tags:"Brushless motor, PWM, C",
 en:{short:"Motor driver",name:"Brushless motor driver",line:"A driver board that turns a brushless motor smoothly by controlling its current instead of just its voltage.",
  why:"Motor control puts power electronics, sensing and fast maths on one small board.",did:"Power stage, current sensing, and the control loop that runs on every PWM cycle.",result:"Add one measured result here, such as speed error under load.",flow:["Battery","Power stage","Motor","Current sense","Control loop"]},
 zh:{short:"电机驱动",name:"无刷电机驱动器",line:"通过控制电流（而不只是电压）让无刷电机平稳转动的驱动板。",
  why:"电机控制把功率电子、采样和快速运算放在了同一块小板上。",did:"功率级、电流采样，以及每个 PWM 周期都会运行的控制环。",result:"这里填一个实测结果，例如带载时的转速误差。",flow:["电池","功率级","电机","电流采样","控制环"]},
 file:"foc.c",src:`#include <math.h>

typedef struct { float d, q; } dq_t;

// Clarke and Park transforms: two phase currents in,
// steady d/q currents out (assumes ia + ib + ic = 0).
dq_t to_dq(float ia, float ib, float theta) {
  float alpha = ia;
  float beta  = (ia + 2.0f * ib) * 0.57735027f;
  float s = sinf(theta), c = cosf(theta);
  return (dq_t){  alpha * c + beta * s,
                 -alpha * s + beta * c };
}`},
{id:"node",sample:true,lanes:["mcu"],tags:"ESP32, low power, Wi-Fi",
 en:{short:"Weather node",name:"Solar weather node",line:"An outdoor sensor that wakes up, sends temperature and humidity, and goes back to sleep.",
  why:"Running for months on a small battery makes every milliamp and every second awake matter.",did:"Sensor board, sleep schedule, wireless upload and a simple weatherproof case.",result:"Add one measured result here, such as sleep current or days between charges.",flow:["Solar panel","Battery","ESP32","Sensor","Wi-Fi"]},
 zh:{short:"气象节点",name:"太阳能气象节点",line:"户外传感器：醒来，发送温湿度，然后继续休眠。",
  why:"想靠一块小电池撑几个月，每一毫安、每一秒唤醒时间都要算清楚。",did:"传感器板、休眠策略、无线上传和简单的防水外壳。",result:"这里填一个实测结果，例如休眠电流或续航天数。",flow:["太阳能板","电池","ESP32","传感器","Wi-Fi"]},
 file:"node.ino",src:`#include "esp_sleep.h"

constexpr uint64_t SLEEP_US = 10ULL * 60 * 1000000;  // 10 minutes
RTC_DATA_ATTR uint32_t wakes = 0;   // survives deep sleep

void setup() {
  Serial.begin(115200);
  wakes++;
  Serial.printf("wake %u\\n", (unsigned)wakes);

  // Read the sensor and send the values here.

  esp_sleep_enable_timer_wakeup(SLEEP_US);
  esp_deep_sleep_start();           // never returns
}

void loop() {}`},
{id:"plot",sample:true,lanes:["code"],tags:"Python, pyserial, testing",
 en:{short:"Serial plotter",name:"Serial data plotter",line:"A desktop tool that reads values from a board over USB and draws them live, so problems show up at once.",
  why:"Scrolling numbers hide problems that a line on a chart makes obvious.",did:"Serial reader, tolerant parser, live chart and logging to CSV.",result:"Add one measured result here, such as the sample rate it keeps up with.",flow:["Board","USB serial","Parser","Live chart","CSV log"]},
 zh:{short:"串口绘图",name:"串口数据绘图工具",line:"桌面小工具：通过 USB 读取板子的数据并实时画出来，问题一眼就能看到。",
  why:"滚动的数字会掩盖问题，画成曲线就很明显。",did:"串口读取、容错解析、实时图表和 CSV 记录。",result:"这里填一个实测结果，例如能跟上的采样率。",flow:["板子","USB 串口","解析","实时图表","CSV 记录"]},
 file:"reader.py",src:`import serial

def parse(line: bytes) -> list[float] | None:
    """Turn b'1.2,3.4\\r\\n' into [1.2, 3.4]; None if garbled."""
    try:
        return [float(x) for x in line.decode("ascii").split(",")]
    except (UnicodeDecodeError, ValueError):
        return None

def stream(port: str, baud: int = 115200):
    with serial.Serial(port, baud, timeout=1) as link:
        while True:
            values = parse(link.readline())
            if values:
                yield values`},
{id:"rover",sample:true,lanes:["mcu","code"],tags:"Arduino, PID, C++",
 en:{short:"Line rover",name:"Line-following rover",line:"A two-wheel robot that follows a line on the floor and slows down before it hits anything.",
  why:"It is a compact way to show sensing, control and mechanics working together.",did:"Chassis, sensor wiring, motor control and tuning the steering loop.",result:"Add one measured result here, such as lap time or top speed on the line.",flow:["Line sensors","Steering loop","Motor driver","Wheels"]},
 zh:{short:"循迹小车",name:"循迹小车",line:"两轮小车，沿着地面的线行驶，遇到障碍前会减速。",
  why:"它用很小的体量展示了传感、控制和机械如何配合。",did:"底盘、传感器接线、电机控制和转向环调参。",result:"这里填一个实测结果，例如单圈时间或最高循迹速度。",flow:["循迹传感器","转向控制","电机驱动","车轮"]},
 file:"steer.cpp",src:`struct Pid {
  float kp, ki, kd;
  float sum = 0, last = 0;

  // error: line position, negative = left. dt in seconds.
  float step(float error, float dt) {
    sum += error * dt;
    if (sum >  1.0f) sum =  1.0f;   // stop the integral running away
    if (sum < -1.0f) sum = -1.0f;
    float slope = (error - last) / dt;
    last = error;
    return kp * error + ki * sum + kd * slope;
  }
};`}];
const FACTS={en:[["Degree","University, degree and year to be added"],["Looking for","Role or programme, and location, to be added"],["Boards","Schematic capture, layout, soldering (sample)"],["Firmware","C and C++ on microcontrollers (sample)"],["Software","Python tools and test scripts (sample)"]],
 zh:[["学历","学校、专业、年份待补"],["目标","岗位或申请项目、地点待补"],["电路板","原理图、布线、焊接（示例）"],["固件","单片机上的 C 和 C++（示例）"],["软件","Python 工具和测试脚本（示例）"]]};
const WAYS={en:[["Email","To be added"],["GitHub","To be added"],["LinkedIn","To be added"],["Résumé PDF","To be added"]],zh:[["邮箱","待补"],["GitHub","待补"],["LinkedIn","待补"],["简历 PDF","待补"]]};
