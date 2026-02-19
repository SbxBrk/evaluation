
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new WeakMap();
FuzzerInjectionPoint(2);
const t1 = "prototype";
FuzzerInjectionPoint(3);
t1[10] *= -536870912;
FuzzerInjectionPoint(4);
class C5 {

    static #d = "prototype";

}
FuzzerInjectionPoint(7);
new C5();
FuzzerInjectionPoint(8);
~-44773;
FuzzerInjectionPoint(9);
new Uint8ClampedArray();
FuzzerInjectionPoint(10);
const v16 = constructor();
FuzzerInjectionPoint(11);
function f17() {
FuzzerInjectionPoint(12);
    const v18 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
v16.constructor = f17;
FuzzerInjectionPoint(20);
new Float64Array(1649830064);
FuzzerInjectionPoint(21);
v16.encodeURI(constructor);
FuzzerInjectionPoint(22);
class C23 {

}