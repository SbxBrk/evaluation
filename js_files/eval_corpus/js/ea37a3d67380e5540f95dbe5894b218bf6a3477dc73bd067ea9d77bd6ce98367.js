
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f2(a3) {
FuzzerInjectionPoint(4);
        return f2;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    Object.defineProperty(this, "f", { configurable: true, enumerable: true, set: f2 });
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v4 = new F0();
FuzzerInjectionPoint(9);
Object.defineProperty(Uint8ClampedArray, "d", { configurable: true, enumerable: true, value: v4 });
FuzzerInjectionPoint(10);
const v7 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(11);
v7[102] = 122;
FuzzerInjectionPoint(12);
v7[79] = Uint8ClampedArray;
FuzzerInjectionPoint(13);
Object.defineProperty(v7, 82, { writable: true, enumerable: true, value: 247 });
FuzzerInjectionPoint(14);
const v9 = { ...v7 };
FuzzerInjectionPoint(15);