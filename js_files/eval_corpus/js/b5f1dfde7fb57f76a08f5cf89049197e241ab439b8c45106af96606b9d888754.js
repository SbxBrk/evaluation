
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f2() {
FuzzerInjectionPoint(3);
        const v3 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
        for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(5);
            [v3[v4]];
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        return v3;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    try { f2.call(f0, f0, f0); } catch (e) {}
FuzzerInjectionPoint(10);
    const v9 = this.constructor;
FuzzerInjectionPoint(11);
    v9(a1, f2, f2);
FuzzerInjectionPoint(12);
    return v9;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
new f0(f0);
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);