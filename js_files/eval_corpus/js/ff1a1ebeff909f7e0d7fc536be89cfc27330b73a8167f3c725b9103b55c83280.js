
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    try {
FuzzerInjectionPoint(3);
        const v2 = [-1000000.0,0.014234501761067442,111.85240990318448,NaN,1000.0,0.8015664788631287,3.0,1.0,-3.8206199326475705];
FuzzerInjectionPoint(4);
        function f3() {
FuzzerInjectionPoint(5);
            function f4(a5) {
FuzzerInjectionPoint(6);
                return a5;
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
            f4 != v2;
FuzzerInjectionPoint(9);
            return f3;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
    } catch(e7) {
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    Object.seal([2.0,-0.0,-6.214535182901292e+307,1000000.0,2.2250738585072014e-308,3.0,-5.0,0.3721518418862805]);
FuzzerInjectionPoint(14);
    const v15 = {

        set a(a12) {
FuzzerInjectionPoint(16);
            eval();
FuzzerInjectionPoint(17);
        },

    };
FuzzerInjectionPoint(19);
    return f1;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
const v16 = f1();
FuzzerInjectionPoint(22);
f1();
FuzzerInjectionPoint(23);
const v18 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(24);
function f19(a20, a21) {
FuzzerInjectionPoint(25);
    %OptimizeFunctionOnNextCall(v16);
FuzzerInjectionPoint(26);
    v16();
FuzzerInjectionPoint(27);
    return a20;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
v18.toString = f19;
FuzzerInjectionPoint(30);
class C23 extends Set {

    [v18] = v18;

}