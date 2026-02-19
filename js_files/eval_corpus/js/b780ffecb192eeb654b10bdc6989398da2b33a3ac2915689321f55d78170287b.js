
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.e = 10;
FuzzerInjectionPoint(4);
    this.a = 10;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v3 = new F0();
FuzzerInjectionPoint(7);
function F4(a6) {
FuzzerInjectionPoint(8);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
    function f7(a8, a9, a10) {
FuzzerInjectionPoint(10);
        const v11 = [55201,6];
FuzzerInjectionPoint(11);
        function F12(a14, a15, a16, a17) {
FuzzerInjectionPoint(12);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(13);
            this.a = a14;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        const v18 = new F12();
FuzzerInjectionPoint(16);
        for (const v21 in ([v11,f7,v11,v18])[3]) {
FuzzerInjectionPoint(17);
            a6.hasOwnProperty(v21);
FuzzerInjectionPoint(18);
        }
FuzzerInjectionPoint(19);
        return this;
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    f7(a6, a6, F0);
FuzzerInjectionPoint(22);
    const v24 = f7();
FuzzerInjectionPoint(23);
    %OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(24);
    f7(F4, v24, a6);
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
new F4(v3);
FuzzerInjectionPoint(27);
new F4(F4);
FuzzerInjectionPoint(28);