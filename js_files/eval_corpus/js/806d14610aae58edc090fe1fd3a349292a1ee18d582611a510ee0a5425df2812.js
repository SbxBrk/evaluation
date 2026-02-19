
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [-5.821274729682296e+307,-1000000000.0,-1000.0,-1000000.0,2.220446049250313e-16,-Infinity,1e-15,288.14106161941186,-6.754939118987451];
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
    const v6 = -31630 == [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
    let v8;
FuzzerInjectionPoint(5);
    try { v8 = ("MAX_SAFE_INTEGER")["padStart"](...2417, v6); } catch (e) {}
FuzzerInjectionPoint(6);
    try { v8.for(v8, v2); } catch (e) {}
FuzzerInjectionPoint(7);
    return v6;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f4();
FuzzerInjectionPoint(10);
f4();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(12);
f4();
FuzzerInjectionPoint(13);