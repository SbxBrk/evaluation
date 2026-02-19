
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v3 = [1815640915,-1024,-16,268435439,129,0,1763139665,-940820939,-128,5];
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
        const v4 = {};
FuzzerInjectionPoint(5);
    } catch(e5) {
FuzzerInjectionPoint(6);
        let v6 = 10;
FuzzerInjectionPoint(7);
        for (; v6--;) {
FuzzerInjectionPoint(8);
            v3 << 15;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
    } finally {
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    function f10() {
FuzzerInjectionPoint(13);
        return f0;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    class C11 extends f10 {

    }
FuzzerInjectionPoint(17);
    new C11();
FuzzerInjectionPoint(18);
    return f0;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v13 = f0();
FuzzerInjectionPoint(21);
class C14 {

    constructor(a16, a17) {
FuzzerInjectionPoint(23);
        const t22 = this.e;
FuzzerInjectionPoint(24);
        t22();
FuzzerInjectionPoint(25);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(26);
    }

    e = f0;

}
FuzzerInjectionPoint(29);
new C14(f0, v13);
FuzzerInjectionPoint(30);
new C14();