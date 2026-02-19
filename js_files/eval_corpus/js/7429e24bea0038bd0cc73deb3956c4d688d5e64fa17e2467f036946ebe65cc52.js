
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
class C1 {

}
FuzzerInjectionPoint(5);
function f2() {
FuzzerInjectionPoint(6);
    try {
FuzzerInjectionPoint(7);
        /(a)/mugiy;
FuzzerInjectionPoint(8);
        Int32Array.prototype = Int32Array;
FuzzerInjectionPoint(9);
        Array();
FuzzerInjectionPoint(10);
        [-1000000000000.0,2.0,-1e-15,-5.0050640670918645];
FuzzerInjectionPoint(11);
        const t8 = ([3.0,-4.0,1.7976931348623157e+308,-1.0,-7.081833756406592]).constructor;
FuzzerInjectionPoint(12);
        t8();
FuzzerInjectionPoint(13);
        [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(14);
        const v12 = {};
FuzzerInjectionPoint(15);
        C1.trimEnd();
FuzzerInjectionPoint(16);
    } catch(e14) {
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    let v15 = 0;
FuzzerInjectionPoint(19);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(20);
        let v16 = v15 ?? C0;
FuzzerInjectionPoint(21);
        v16--;
FuzzerInjectionPoint(22);
        const v18 = -v16;
FuzzerInjectionPoint(23);
        v18 <= v18;
FuzzerInjectionPoint(24);
        v15++;
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
f2();
FuzzerInjectionPoint(28);
f2();
FuzzerInjectionPoint(29);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(30);
f2();