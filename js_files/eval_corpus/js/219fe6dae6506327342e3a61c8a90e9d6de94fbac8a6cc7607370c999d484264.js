
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = {

        valueOf() {
FuzzerInjectionPoint(4);
            return this;
FuzzerInjectionPoint(5);
        },

    };
FuzzerInjectionPoint(7);
    const v3 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(8);
    (9007199254740992n * 9007199254740992n) ^ 9007199254740992n;
FuzzerInjectionPoint(9);
    function f7() {
FuzzerInjectionPoint(10);
        return f0;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    function f8() {
FuzzerInjectionPoint(13);
        return f8;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return v3.fill(f0);
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
function f10(a11) {
FuzzerInjectionPoint(18);
    const v14 = Array(122);
FuzzerInjectionPoint(19);
    v14.fill(f10);
FuzzerInjectionPoint(20);
    const v16 = { __proto__: v14 };
FuzzerInjectionPoint(21);
    const v17 = v16.toLocaleString(f10, v16, f10);
FuzzerInjectionPoint(22);
    return v17.match(v17);
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f10.toString = f0;
FuzzerInjectionPoint(25);
try { f10(f10); } catch (e) {}