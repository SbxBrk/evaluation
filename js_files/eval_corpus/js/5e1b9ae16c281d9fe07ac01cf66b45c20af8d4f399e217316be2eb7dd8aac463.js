
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [2.220446049250313e-16,5.593589564166395,-2.220446049250313e-16,1000000000000.0,-843.3619849841489,-1.1142214413544618e+308,-1000000.0,NaN,-1000000.0,437153.9878857038];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    const v4 = ("268435456").codePointAt();
FuzzerInjectionPoint(4);
    v4 - v4;
FuzzerInjectionPoint(5);
    function f6(a7) {
FuzzerInjectionPoint(6);
        return f6;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    function f8(a9, a10, a11) {
FuzzerInjectionPoint(9);
        return f8;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f8.caller = f8;
FuzzerInjectionPoint(12);
    const v12 = [1];
FuzzerInjectionPoint(13);
    v12.push(1629231674n);
FuzzerInjectionPoint(14);
    v12.unshift(f8);
FuzzerInjectionPoint(15);
    for (let [i17, i18] = (() => {
FuzzerInjectionPoint(16);
            v12.b = 0;
FuzzerInjectionPoint(17);
            return [0, 10];
FuzzerInjectionPoint(18);
        })();

        i18 | i18, i17;

        ) {
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    const v27 = new Int16Array(128);
FuzzerInjectionPoint(23);
    function f28(a29, a30, a31) {
FuzzerInjectionPoint(24);
        v27[3] &&= 10000;
FuzzerInjectionPoint(25);
        return f6;
FuzzerInjectionPoint(26);
    }
FuzzerInjectionPoint(27);
    f28();
FuzzerInjectionPoint(28);
    return f2;
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
f2();
FuzzerInjectionPoint(31);
f2();
FuzzerInjectionPoint(32);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(33);
f2(v1);