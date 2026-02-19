
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-9,268435441,-4294967295,536870887,2147483649,45780,26462,-4294967296];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    const v3 = {};
FuzzerInjectionPoint(4);
    class C4 {

        static ["prototype"] = v3;

    }
FuzzerInjectionPoint(7);
    return "prototype";
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
v1[Symbol.toPrimitive] = f2;
FuzzerInjectionPoint(10);
const v8 = WeakMap.constructor;
FuzzerInjectionPoint(11);
try { v8(v1); } catch (e) {}