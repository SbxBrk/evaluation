
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-9007199254740992,-46248,-1896482523,-50735,2147483649,-13,1414551380];
FuzzerInjectionPoint(2);
const v1 = [-2147483647,45513,268435440,-366628631,-536870912];
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    try { a3.keys(); } catch (e) {}
FuzzerInjectionPoint(5);
    let v6;
FuzzerInjectionPoint(6);
    try { v6 = a3.toString(); } catch (e) {}
FuzzerInjectionPoint(7);
    try { v6.blink(); } catch (e) {}
FuzzerInjectionPoint(8);
    const v8 = a4?.forEach;
FuzzerInjectionPoint(9);
    v8.name;
FuzzerInjectionPoint(10);
    let v10;
FuzzerInjectionPoint(11);
    try { v10 = v8(f2); } catch (e) {}
FuzzerInjectionPoint(12);
    v10 ?? v10;
FuzzerInjectionPoint(13);
    const v17 = {

        [a3]: v1,

        a: v1,

        c: v0,

        n(a13) {
FuzzerInjectionPoint(18);
            return a3;
FuzzerInjectionPoint(19);
        },

    };
FuzzerInjectionPoint(21);
    return f2;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
const v18 = f2.toString;
FuzzerInjectionPoint(24);
try { v18(); } catch (e) {}