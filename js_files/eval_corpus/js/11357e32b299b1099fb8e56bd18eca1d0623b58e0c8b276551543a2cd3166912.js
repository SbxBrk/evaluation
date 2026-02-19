
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = undefined;
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    const v3 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(5);
        const v5 = v3[v4];
FuzzerInjectionPoint(6);
        v1--;
FuzzerInjectionPoint(7);
        [v5];
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    function f8(a9) {
FuzzerInjectionPoint(10);
        return { __proto__: v3 };
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    let v12;
FuzzerInjectionPoint(13);
    try { v12 = new Symbol(f8); } catch (e) {}
FuzzerInjectionPoint(14);
    /J*/mdsgy;
FuzzerInjectionPoint(15);
    /\1\2(a(?:\1(b\1\2))\2)\1/msiy;
FuzzerInjectionPoint(16);
    /cfoo[z]*/msiy;
FuzzerInjectionPoint(17);
    -869939044 << v12;
FuzzerInjectionPoint(18);
    781719070 + v12;
FuzzerInjectionPoint(19);
    const v21 = new Uint8ClampedArray(1);
FuzzerInjectionPoint(20);
    v21[0] = v21;
FuzzerInjectionPoint(21);
    return -869939044;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f2();
FuzzerInjectionPoint(24);
f2();
FuzzerInjectionPoint(25);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(26);
f2();
FuzzerInjectionPoint(27);