
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Date(Date);
FuzzerInjectionPoint(2);
function f2(a3, a4, a5, a6) {
FuzzerInjectionPoint(3);
    return { __proto__: v1 };
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v8 = f2(Date, f2, Date, f2);
FuzzerInjectionPoint(6);
let v9;
FuzzerInjectionPoint(7);
try { v9 = v8.toUTCString(); } catch (e) {}
FuzzerInjectionPoint(8);
const v10 = f2(v1, v8, v9, Date);
FuzzerInjectionPoint(9);
try { v10.setYear(); } catch (e) {}
FuzzerInjectionPoint(10);