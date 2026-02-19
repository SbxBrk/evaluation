
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1073741825,16,257,-7,15,-9223372036854775808];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    const v4 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(5);
        v4.valueOf = v0[1738090190];
FuzzerInjectionPoint(6);
        const v7 = {};
FuzzerInjectionPoint(7);
        v7.e = v5;
FuzzerInjectionPoint(8);
        v7.a = -163530867;
FuzzerInjectionPoint(9);
        v7.d = v5;
FuzzerInjectionPoint(10);
        const v8 = {};
FuzzerInjectionPoint(11);
        v8.e = v5;
FuzzerInjectionPoint(12);
        v8.a = -163530867;
FuzzerInjectionPoint(13);
        v8.d = -2147483647;
FuzzerInjectionPoint(14);
        [v4,-163530867,v4];
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    return -2147483647;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f2();
FuzzerInjectionPoint(19);
f2();
FuzzerInjectionPoint(20);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(21);
f2();
FuzzerInjectionPoint(22);