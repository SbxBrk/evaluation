
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v0 = 0; v0 < 5; v0++) {
FuzzerInjectionPoint(2);
    function F1() {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v3 = new F1();
FuzzerInjectionPoint(6);
    function F4(a6) {
FuzzerInjectionPoint(7);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
        function f7(a8, a9, a10) {
FuzzerInjectionPoint(9);
            const v11 = [55201,6];
FuzzerInjectionPoint(10);
            function F12(a14, a15, a16, a17) {
FuzzerInjectionPoint(11);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(12);
                this.a = a14;
FuzzerInjectionPoint(13);
            }
FuzzerInjectionPoint(14);
            const v18 = new F12(F1, a9, F1, this);
FuzzerInjectionPoint(15);
            const v20 = ([v11,f7,v11,v18])[3];
FuzzerInjectionPoint(16);
            for (const v21 in v20) {
FuzzerInjectionPoint(17);
                a6.hasOwnProperty(v21);
FuzzerInjectionPoint(18);
            }
FuzzerInjectionPoint(19);
            return v20;
FuzzerInjectionPoint(20);
        }
FuzzerInjectionPoint(21);
        f7(F4, v3, f7);
FuzzerInjectionPoint(22);
        %OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(23);
        f7(v0, v3, this);
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    new F4(v3);
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);