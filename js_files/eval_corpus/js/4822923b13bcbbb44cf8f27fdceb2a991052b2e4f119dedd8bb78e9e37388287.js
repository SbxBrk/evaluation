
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
        return f7;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    function f8() {
FuzzerInjectionPoint(13);
        /Fxa\nb\bcLGd(?!\1(a\1)\1)\1/sgiy;
FuzzerInjectionPoint(14);
        return 9007199254740992n;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    return v3.fill(f0);
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
function f11(a12) {
FuzzerInjectionPoint(19);
    const v15 = Array(122);
FuzzerInjectionPoint(20);
    v15.fill(f11);
FuzzerInjectionPoint(21);
    const v18 = ({ __proto__: v15 }).toLocaleString(122, a12, v15, f0);
FuzzerInjectionPoint(22);
    v18.match(v18);
FuzzerInjectionPoint(23);
    return 122;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f11.toString = f0;
FuzzerInjectionPoint(26);
try { f11(); } catch (e) {}