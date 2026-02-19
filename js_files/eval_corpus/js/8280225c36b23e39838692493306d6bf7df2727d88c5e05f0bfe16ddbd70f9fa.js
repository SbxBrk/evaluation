
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return ([4,-61572,9,1957989437,1073741824,128,-2]).fill(f0);
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f3(a4) {
FuzzerInjectionPoint(5);
    const v7 = Array(122);
FuzzerInjectionPoint(6);
    v7.fill(f3);
FuzzerInjectionPoint(7);
    v7[73] = v7;
FuzzerInjectionPoint(8);
    const v10 = ({ __proto__: v7 }).toLocaleString(f3, a4);
FuzzerInjectionPoint(9);
    return v10.match(v10);
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f3.toString = f0;
FuzzerInjectionPoint(12);
try { f3(f3); } catch (e) {}
FuzzerInjectionPoint(13);