
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    m(a3) {
FuzzerInjectionPoint(3);
    }

}
FuzzerInjectionPoint(5);
new C1();
FuzzerInjectionPoint(6);
C1[Symbol.iterator];
FuzzerInjectionPoint(7);
new Uint8Array();
FuzzerInjectionPoint(8);
function f12() {
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
new Uint8ClampedArray();
FuzzerInjectionPoint(11);
new Float32Array();
FuzzerInjectionPoint(12);
new Int8Array();
FuzzerInjectionPoint(13);
const v23 = [Map,Map,Map];
FuzzerInjectionPoint(14);
const v24 = /0s4L/usy;
FuzzerInjectionPoint(15);
function f26() {
FuzzerInjectionPoint(16);
    const t15 = 122;
FuzzerInjectionPoint(17);
    t15[109] = 122;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
Object.defineProperty(Int32Array, "toString", { enumerable: true, value: f26 });
FuzzerInjectionPoint(20);
const v29 = v23 ** v24;
FuzzerInjectionPoint(21);
~v24;
FuzzerInjectionPoint(22);
v29 >> v23;
FuzzerInjectionPoint(23);
[f12,Map,v23,v23,Map];
FuzzerInjectionPoint(24);
gc();
FuzzerInjectionPoint(25);
const v37 = new Float64Array();
FuzzerInjectionPoint(26);
Map.__proto__ = v37;
FuzzerInjectionPoint(27);
gc({ execution: "async" });