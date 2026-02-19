
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v2 = [a1,a1];
FuzzerInjectionPoint(3);
    function F3(a5, a6) {
FuzzerInjectionPoint(4);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
        const v7 = [53896,2,16,536870887,2146392764,4294967297,-4294967295];
FuzzerInjectionPoint(6);
        const v8 = [-1838,908941924,-61700,268435440,-15,-7920,65536,-4096,-13,37974];
FuzzerInjectionPoint(7);
        v7.concat(...v8, ...v8, ...v7, v2);
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    try { new F3(f0, f0); } catch (e) {}
FuzzerInjectionPoint(10);
    return f0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);