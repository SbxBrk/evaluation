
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
        const v14 = new F8();
FuzzerInjectionPoint(10);
        const v16 = ([v7,F8,v7,v14])[3];
FuzzerInjectionPoint(11);
        function f17() {
FuzzerInjectionPoint(12);
            return v14;
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        for (const v18 in v16) {
FuzzerInjectionPoint(15);
            f17.hasOwnProperty(v18);
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
        return f17;
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    f3(f3(f3, this, F0), F0, this);
FuzzerInjectionPoint(20);
    %OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(21);
    f3(F0, this, this);
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
new F0(F0);
FuzzerInjectionPoint(24);