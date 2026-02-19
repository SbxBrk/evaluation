
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f3(a4, a5, a6) {
FuzzerInjectionPoint(4);
        const v7 = [55201,6];
FuzzerInjectionPoint(5);
        function F8(a10, a11, a12, a13) {
FuzzerInjectionPoint(6);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
            this.a = a10;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        const v14 = new F8(this, a4, this, a4);
FuzzerInjectionPoint(10);
        for (const v17 in ([v7,f3,v7,v14])[3]) {
FuzzerInjectionPoint(11);
            a2.hasOwnProperty(v17);
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        return a5;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    const v19 = f3(F0, f3, F0);
FuzzerInjectionPoint(16);
    f3(this, F0, a2);
FuzzerInjectionPoint(17);
    %OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(18);
    f3(v19, F0, f3);
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
new F0(F0);
FuzzerInjectionPoint(21);