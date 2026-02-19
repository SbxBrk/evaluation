
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = [1935898983];
FuzzerInjectionPoint(5);
function f5(a6, a7) {
FuzzerInjectionPoint(6);
    const v10 = {

        p(a9) {
FuzzerInjectionPoint(8);
            return undefined;
FuzzerInjectionPoint(9);
        },

    };
FuzzerInjectionPoint(11);
    try { v10(); } catch (e) {}
FuzzerInjectionPoint(12);
    F1[v3] = a7;
FuzzerInjectionPoint(13);
    return a6;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
v3[Symbol.toPrimitive] = f5;
FuzzerInjectionPoint(16);
const v13 = [v3];
FuzzerInjectionPoint(17);
try { v13.toString(); } catch (e) {}