
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    8 = -12;

}
FuzzerInjectionPoint(4);
const v3 = new C2();
FuzzerInjectionPoint(5);
function f6() {
FuzzerInjectionPoint(6);
    const t5 = "f";
FuzzerInjectionPoint(7);
    t5["10000"] = 1202553104;
FuzzerInjectionPoint(8);
    const v10 = /FHG[\c1]/dgiy;
FuzzerInjectionPoint(9);
    const v11 = /a\b!h(?: foo )+/dv;
FuzzerInjectionPoint(10);
    const t7 = "f";
FuzzerInjectionPoint(11);
    t7[8] += -163530867;
FuzzerInjectionPoint(12);
    class C12 {

    }
FuzzerInjectionPoint(14);
    const t13 = [Infinity,199900.9763794921];
FuzzerInjectionPoint(15);
    t13[129] = Date;
FuzzerInjectionPoint(16);
    function f15() {
FuzzerInjectionPoint(17);
        function f16(a17) {
FuzzerInjectionPoint(18);
            return a17;
FuzzerInjectionPoint(19);
        }
FuzzerInjectionPoint(20);
        delete v10[13126n];
FuzzerInjectionPoint(21);
        v3.toString(f16, 2147483648, Date, v11);
FuzzerInjectionPoint(22);
        with (5) {
FuzzerInjectionPoint(23);
            try { C12["sign"](); } catch (e) {}
FuzzerInjectionPoint(24);
        }
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    f15();
FuzzerInjectionPoint(27);
    f15();
FuzzerInjectionPoint(28);
    %OptimizeFunctionOnNextCall(f15);
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
f6();
FuzzerInjectionPoint(31);
f6();
FuzzerInjectionPoint(32);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(33);
f6();