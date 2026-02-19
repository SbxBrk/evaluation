
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint16Array(2032);
FuzzerInjectionPoint(2);
new Uint8Array(10);
FuzzerInjectionPoint(3);
const v8 = new Float64Array(255);
FuzzerInjectionPoint(4);
let v9 = 54168;
FuzzerInjectionPoint(5);
[2147483648,15,-4294967297,-1215256933];
FuzzerInjectionPoint(6);
[1879370376,268435440,536870912,0,5,15,-1024,65536,2,-9007199254740990];
FuzzerInjectionPoint(7);
[6,-33693];
FuzzerInjectionPoint(8);
function f15(a16, a17, a18) {
FuzzerInjectionPoint(9);
    let v19 = undefined;
FuzzerInjectionPoint(10);
    let v24 = 5.455570721447976e+306;
FuzzerInjectionPoint(11);
    ({"buffer":v24,"byteLength":v19,"length":v9,} = v8);
FuzzerInjectionPoint(12);
    delete v8[1073741825];
FuzzerInjectionPoint(13);
    function f29(a30) {
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    const v31 = f29.length;
FuzzerInjectionPoint(16);
    function f32(a33, a34, a35) {
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    const v36 = Array(v31);
FuzzerInjectionPoint(19);
    class C37 {

        constructor(a39, a40) {
FuzzerInjectionPoint(21);
            v36["getUTCHours"]("getUTCHours", f32);
FuzzerInjectionPoint(22);
        }

    }
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
class C43 extends f15 {

}
FuzzerInjectionPoint(27);
new C43();
FuzzerInjectionPoint(28);
new C43();
FuzzerInjectionPoint(29);
%OptimizeFunctionOnNextCall(f15);
FuzzerInjectionPoint(30);
f15();