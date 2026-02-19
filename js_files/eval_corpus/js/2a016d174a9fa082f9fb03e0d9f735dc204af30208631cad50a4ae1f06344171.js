
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(2);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(3);
        gc({});
FuzzerInjectionPoint(4);
        const v7 = new Int32Array();
FuzzerInjectionPoint(5);
        function f8(a9, a10) {
FuzzerInjectionPoint(6);
            const v11 = { ...v7 };
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
[2147483648,2,-15,-5,536870912,9223372036854775807,14,3,-54020421,2];
FuzzerInjectionPoint(11);
function f15(a16, a17, a18) {
FuzzerInjectionPoint(12);
    function F19() {
FuzzerInjectionPoint(13);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    F19.hasOwnProperty(-2.220446049250313e-16);
FuzzerInjectionPoint(16);
    if (F19) {
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f15.caller = f15;
FuzzerInjectionPoint(20);