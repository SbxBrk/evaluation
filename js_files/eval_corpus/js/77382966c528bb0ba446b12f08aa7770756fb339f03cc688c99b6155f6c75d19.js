
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
        const v8 = this.console;
FuzzerInjectionPoint(4);
        v8.profile(a4, f1, a5, v8);
FuzzerInjectionPoint(5);
        return v8;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f3();
FuzzerInjectionPoint(8);
    return Int8Array;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
Int8Array[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(11);
const v15 = constructor().load;
FuzzerInjectionPoint(12);
try { v15(Int8Array); } catch (e) {}
FuzzerInjectionPoint(13);