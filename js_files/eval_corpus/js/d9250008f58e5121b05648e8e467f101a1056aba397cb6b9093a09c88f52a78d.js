
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    (9007199254740992n * 9007199254740992n) ^ 9007199254740992n;
FuzzerInjectionPoint(4);
    function f5() {
FuzzerInjectionPoint(5);
        return f5;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    function f6() {
FuzzerInjectionPoint(8);
        return f6;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return v1.fill(f0);
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
function f8(a9) {
FuzzerInjectionPoint(13);
    const v12 = Array(122);
FuzzerInjectionPoint(14);
    v12.fill(f8);
FuzzerInjectionPoint(15);
    const v14 = { __proto__: v12 };
FuzzerInjectionPoint(16);
    const v15 = v14.toLocaleString(v14, 122, v14, a9);
FuzzerInjectionPoint(17);
    return v15.match(v15);
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f8.toString = f0;
FuzzerInjectionPoint(20);
try { f8(f8); } catch (e) {}
FuzzerInjectionPoint(21);