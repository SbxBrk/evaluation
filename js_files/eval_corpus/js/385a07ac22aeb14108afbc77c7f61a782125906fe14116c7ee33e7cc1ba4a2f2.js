
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = {};
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
f0();
FuzzerInjectionPoint(5);
class C3 extends f0 {

}
FuzzerInjectionPoint(7);
class C4 {

}
FuzzerInjectionPoint(9);
function f5() {
FuzzerInjectionPoint(10);
    const v6 = {};
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
function f7() {
FuzzerInjectionPoint(13);
    const v8 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(14);
    v8.at();
FuzzerInjectionPoint(15);
    for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(16);
        const v11 = v8[v10];
FuzzerInjectionPoint(17);
        class C12 {

        }
FuzzerInjectionPoint(19);
        function f13() {
FuzzerInjectionPoint(20);
        }
FuzzerInjectionPoint(21);
        const v14 = { a: v11, [C12]: C12, 2186: f13 };
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    function f15(a16) {
FuzzerInjectionPoint(24);
        const v20 = {

            get f() {
FuzzerInjectionPoint(26);
            },

            set asyncDispose(a19) {
FuzzerInjectionPoint(28);
            },

        };
FuzzerInjectionPoint(30);
    }
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
f7();
FuzzerInjectionPoint(33);
const v24 = {

    p(a23) {
FuzzerInjectionPoint(35);
    },

};
FuzzerInjectionPoint(37);
%OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(38);
f7();