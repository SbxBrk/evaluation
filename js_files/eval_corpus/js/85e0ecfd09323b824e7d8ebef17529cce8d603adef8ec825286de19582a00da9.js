
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f2(a3, a4) {
FuzzerInjectionPoint(3);
        class C6 extends Array {

        }
FuzzerInjectionPoint(5);
        class C8 {

            9 = 4294967295n;

        }
FuzzerInjectionPoint(8);
        let v9 = 0;
FuzzerInjectionPoint(9);
        while ((() => {
FuzzerInjectionPoint(10);
                const v11 = v9 < 9;
FuzzerInjectionPoint(11);
                v11 || v11;
FuzzerInjectionPoint(12);
                return v11;
FuzzerInjectionPoint(13);
            })()) {
FuzzerInjectionPoint(14);
            try { Array.findIndex(); } catch (e) {}
FuzzerInjectionPoint(15);
            function F14(a16, a17, a18) {
FuzzerInjectionPoint(16);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(17);
                this.c = F14;
FuzzerInjectionPoint(18);
            }
FuzzerInjectionPoint(19);
            new F14(C6);
FuzzerInjectionPoint(20);
            v9++;
FuzzerInjectionPoint(21);
        }
FuzzerInjectionPoint(22);
        return a4;
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    Promise.prototype;
FuzzerInjectionPoint(25);
    const v23 = new Promise(f2);
FuzzerInjectionPoint(26);
    return v23;
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
f0(f0);
FuzzerInjectionPoint(29);
f0();
FuzzerInjectionPoint(30);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(31);
f0();