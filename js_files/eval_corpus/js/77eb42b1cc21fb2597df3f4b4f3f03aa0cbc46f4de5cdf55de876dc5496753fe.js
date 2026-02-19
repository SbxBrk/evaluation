
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = 1496270744 != [-14,9,9007199254740990,1005543018,590159221,5,23508,965616573];
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    return f3;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f4(a5, a6) {
FuzzerInjectionPoint(6);
    const v10 = {

        ...a6,

        [f3]: a5,

        get f() {
FuzzerInjectionPoint(10);
            try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    return v10;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f4(f4, f4(v2));