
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
try { v4.pop(v2, Uint8ClampedArray, Uint8ClampedArray, v4, v4); } catch (e) {}
FuzzerInjectionPoint(6);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(7);
    ({}).constructor.freeze(a9);
FuzzerInjectionPoint(8);
    return Proxy;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
try { f6(Uint8ClampedArray, Uint8ClampedArray, v4); } catch (e) {}
FuzzerInjectionPoint(11);
const v15 = [Proxy];
FuzzerInjectionPoint(12);
class C16 {

    constructor(a18, a19, a20) {
FuzzerInjectionPoint(14);
        a20[536870912] **= a19;
FuzzerInjectionPoint(15);
        v15.__proto__ = v1;
FuzzerInjectionPoint(16);
        v15.concat(v4);
FuzzerInjectionPoint(17);
    }

}
FuzzerInjectionPoint(19);
new C16(-32251, -32251, v15);