
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return {};
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
let v2 = f0();
FuzzerInjectionPoint(5);
[-865879.4747004735];
FuzzerInjectionPoint(6);
function f4() {
FuzzerInjectionPoint(7);
    const v6 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(8);
    function f7(a8) {
FuzzerInjectionPoint(9);
        const v9 = {};
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(12);
        const v11 = v6[v10];
FuzzerInjectionPoint(13);
        function f12() {
FuzzerInjectionPoint(14);
            function f13(a14, a15) {
FuzzerInjectionPoint(15);
            }
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
        v2--;
FuzzerInjectionPoint(18);
        [v11];
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    const v21 = {

        get f() {
FuzzerInjectionPoint(22);
        },

        set asyncDispose(a20) {
FuzzerInjectionPoint(24);
        },

    };
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
f4();
FuzzerInjectionPoint(28);
f4();
FuzzerInjectionPoint(29);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(30);
f4();