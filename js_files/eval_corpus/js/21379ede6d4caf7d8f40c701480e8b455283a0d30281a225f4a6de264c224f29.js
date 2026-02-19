
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    const v3 = v2.keys();
FuzzerInjectionPoint(4);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(5);
        const v5 = v4 >> v4;
FuzzerInjectionPoint(6);
        v5 - v5;
FuzzerInjectionPoint(7);
        const v7 = [v2];
FuzzerInjectionPoint(8);
        v3[0];
FuzzerInjectionPoint(9);
        class C9 {

        }
FuzzerInjectionPoint(11);
        v7[0];
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    const v13 = new Uint8ClampedArray(1);
FuzzerInjectionPoint(14);
    v13[0] = v13;
FuzzerInjectionPoint(15);
    const v14 = [-1000000.0];
FuzzerInjectionPoint(16);
    const v15 = [-3.514511838138425e+307,-1.7976931348623157e+308,-1.4515033196894892e+308];
FuzzerInjectionPoint(17);
    try { v15.reduce(); } catch (e) {}
FuzzerInjectionPoint(18);
    function f17(a18, a19, a20) {
FuzzerInjectionPoint(19);
        const v21 = { h: v14 };
FuzzerInjectionPoint(20);
        return f1;
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    v13[0] = 1024;
FuzzerInjectionPoint(23);
    return f1;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f1();
FuzzerInjectionPoint(26);
f1();
FuzzerInjectionPoint(27);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(28);
f1();