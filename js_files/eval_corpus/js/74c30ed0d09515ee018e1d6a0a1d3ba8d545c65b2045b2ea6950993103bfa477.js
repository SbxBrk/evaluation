
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array();
FuzzerInjectionPoint(2);
new Uint8ClampedArray();
FuzzerInjectionPoint(3);
new Uint32Array();
FuzzerInjectionPoint(4);
function F13(a15, a16, a17) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F13(1024, 179);
FuzzerInjectionPoint(8);
new F13(179, v2);
FuzzerInjectionPoint(9);
new F13();
FuzzerInjectionPoint(10);
/(\x01)/uy;
FuzzerInjectionPoint(11);
const v27 = {};
FuzzerInjectionPoint(12);
function f28(a29, a30, a31) {
FuzzerInjectionPoint(13);
    return a30;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f28();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f28);
FuzzerInjectionPoint(17);
function f34() {
FuzzerInjectionPoint(18);
    const v39 = {

        get b() {
FuzzerInjectionPoint(20);
        },

    };
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
function f40() {
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
for (let v43 = 0; v43 < 25; v43++) {
FuzzerInjectionPoint(26);
    class C46 extends Date {

    }
FuzzerInjectionPoint(28);
    new C46();
FuzzerInjectionPoint(29);
    new C46();
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
const v50 = Array();
FuzzerInjectionPoint(32);
Object.defineProperty(v50, 2, { configurable: true, value: -34682 });
FuzzerInjectionPoint(33);
function f52() {
FuzzerInjectionPoint(34);
    return f28 ** Array.isArray();
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
Symbol[Symbol] = f52;
FuzzerInjectionPoint(37);
Symbol[Symbol] = Array;
FuzzerInjectionPoint(38);
const v56 = {};
FuzzerInjectionPoint(39);
("-8").replaceAll();
FuzzerInjectionPoint(40);
Symbol.description;
FuzzerInjectionPoint(41);
new BigInt64Array();
FuzzerInjectionPoint(42);
let v65 = undefined;
FuzzerInjectionPoint(43);
v65 = { __proto__: v50, g: 1 };