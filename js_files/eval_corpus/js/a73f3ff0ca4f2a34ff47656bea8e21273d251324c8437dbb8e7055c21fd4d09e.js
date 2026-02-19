
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1000000000.0,-5.0,-4.227407870715718,-1.076281533729749e+308,9.0441902266485,2.2250738585072014e-308,1000000.0];
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    let v5;
FuzzerInjectionPoint(4);
    try { v5 = v0(); } catch (e) {}
FuzzerInjectionPoint(5);
    function f6(a7, a8) {
FuzzerInjectionPoint(6);
        function f10() {
FuzzerInjectionPoint(7);
            for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(8);
                try { undefined.m(); } catch (e) {}
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
            return a7;
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        f10.arguments = f10;
FuzzerInjectionPoint(13);
        f10();
FuzzerInjectionPoint(14);
        f10();
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    function f14() {
FuzzerInjectionPoint(17);
        let v15 = -163530867;
FuzzerInjectionPoint(18);
        const v16 = v15--;
FuzzerInjectionPoint(19);
        function f17(a18) {
FuzzerInjectionPoint(20);
            const v19 = { a: v15 };
FuzzerInjectionPoint(21);
        }
FuzzerInjectionPoint(22);
        ({ e: "373523138", ...v5 }).__proto__;
FuzzerInjectionPoint(23);
        f17(v16);
FuzzerInjectionPoint(24);
        return f14;
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    f6(a4, f14);
FuzzerInjectionPoint(27);
    f14();
FuzzerInjectionPoint(28);
    const v25 = f6(v5, f6);
FuzzerInjectionPoint(29);
    f6();
FuzzerInjectionPoint(30);
    f6();
FuzzerInjectionPoint(31);
    return v25;
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
const v28 = f2();
FuzzerInjectionPoint(34);
class C29 {

    constructor(a31, a32) {
FuzzerInjectionPoint(36);
        this.e(v28, v28, a31, this, a31);
FuzzerInjectionPoint(37);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(38);
    }

    e = f2;

}
FuzzerInjectionPoint(41);
const v34 = new C29();
FuzzerInjectionPoint(42);
const t41 = v34.constructor;
FuzzerInjectionPoint(43);
new t41();