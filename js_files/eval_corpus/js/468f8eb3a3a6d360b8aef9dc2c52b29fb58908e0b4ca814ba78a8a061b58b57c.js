
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
class C1 extends C0 {

}
FuzzerInjectionPoint(5);
class C2 {

}
FuzzerInjectionPoint(7);
function f3(a4, a5) {
FuzzerInjectionPoint(8);
    a4.length;
FuzzerInjectionPoint(9);
    try { a5.toString(); } catch (e) {}
FuzzerInjectionPoint(10);
    a5[16];
FuzzerInjectionPoint(11);
    a5[16] = a5;
FuzzerInjectionPoint(12);
    [1073741823,-536870912,9,7,257,268435441,9];
FuzzerInjectionPoint(13);
    function f10() {
FuzzerInjectionPoint(14);
        const v12 = Math.cos();
FuzzerInjectionPoint(15);
        v12 % v12;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    f10();
FuzzerInjectionPoint(18);
    const v15 = {};
FuzzerInjectionPoint(19);
    for (let v16 = 0; v16 < 5; v16++) {
FuzzerInjectionPoint(20);
        try { new C1(v16, a4, a5, ...C0); } catch (e) {}
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    const v18 = /3P/mdvsgi;
FuzzerInjectionPoint(23);
    const v19 = [4294967297,1,9007199254740992,10,268435456,526699605];
FuzzerInjectionPoint(24);
    const v20 = [840523928,1,127,1465286919,35559,372682955,-2061987146,4294967295,256,129];
FuzzerInjectionPoint(25);
    function f22(a23, a24, a25, a26) {
FuzzerInjectionPoint(26);
        a24.g = a24;
FuzzerInjectionPoint(27);
        return v19;
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
    f22(v20, v20);
FuzzerInjectionPoint(30);
    f22(-22310n, v18);
FuzzerInjectionPoint(31);
    return v15;
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
const v29 = f3(C2, C0);
FuzzerInjectionPoint(34);
f3(C2, C2);
FuzzerInjectionPoint(35);
class C31 {

    constructor(a33, a34) {
FuzzerInjectionPoint(37);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(38);
        f3(this, v29);
FuzzerInjectionPoint(39);
    }

}
FuzzerInjectionPoint(41);
new C31();