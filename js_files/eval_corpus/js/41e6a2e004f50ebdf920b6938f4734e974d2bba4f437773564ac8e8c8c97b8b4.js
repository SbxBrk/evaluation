
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [9007199254740990,-9007199254740990,256];
FuzzerInjectionPoint(2);
const v2 = {};
FuzzerInjectionPoint(3);
v2.defineProperty = v2;
FuzzerInjectionPoint(4);
const v4 = new Proxy(v1, v2);
FuzzerInjectionPoint(5);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(6);
    ({}).constructor.freeze(a8);
FuzzerInjectionPoint(7);
    return a8;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
try { f5(Uint8ClampedArray, Uint8ClampedArray, v4); } catch (e) {}
FuzzerInjectionPoint(10);
const v14 = [v4,v4,v4,v4,v4];
FuzzerInjectionPoint(11);
class C15 {

    constructor(a17, a18, a19) {
FuzzerInjectionPoint(13);
        a19[536870912] **= a18;
FuzzerInjectionPoint(14);
        v14.__proto__ = v1;
FuzzerInjectionPoint(15);
        v14.concat();
FuzzerInjectionPoint(16);
    }

}
FuzzerInjectionPoint(18);
new C15(-32251, -32251, v14);