
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    function F2(a4, a5) {
FuzzerInjectionPoint(4);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    return F2;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
v0[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(9);
const v8 = {};
FuzzerInjectionPoint(10);
const v10 = (13n).constructor;
FuzzerInjectionPoint(11);
try { v10.asIntN(v8, v0); } catch (e) {}
FuzzerInjectionPoint(12);