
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
                try { undefined.m(a3, a7); } catch (e) {}
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        f10.arguments = f10;
FuzzerInjectionPoint(12);
        f10();
FuzzerInjectionPoint(13);
        return f10();
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    function f14() {
FuzzerInjectionPoint(16);
        let v15 = -163530867;
FuzzerInjectionPoint(17);
        const v16 = v15--;
FuzzerInjectionPoint(18);
        function f17(a18) {
FuzzerInjectionPoint(19);
            const v19 = { a: v15 };
FuzzerInjectionPoint(20);
            return f2;
FuzzerInjectionPoint(21);
        }
FuzzerInjectionPoint(22);
        ({ e: "373523138", ...v5 }).__proto__;
FuzzerInjectionPoint(23);
        f17(v16);
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    f14();
FuzzerInjectionPoint(26);
    f14();
FuzzerInjectionPoint(27);
    f6();
FuzzerInjectionPoint(28);
    f6();
FuzzerInjectionPoint(29);
    f6();
FuzzerInjectionPoint(30);
    return a3;
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
const v28 = f2();
FuzzerInjectionPoint(33);
class C29 {

    constructor(a31, a32) {
FuzzerInjectionPoint(35);
        this.e();
FuzzerInjectionPoint(36);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(37);
    }

    e = f2;

}
FuzzerInjectionPoint(40);
const v34 = new C29(v28, "373523138");
FuzzerInjectionPoint(41);
const v35 = v34.constructor;
FuzzerInjectionPoint(42);
new v35(v35, v35, C29);