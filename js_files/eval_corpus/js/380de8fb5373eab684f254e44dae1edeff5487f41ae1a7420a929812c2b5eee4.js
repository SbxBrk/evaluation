
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint32Array();
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    const v3 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
    try { v3.flatMap(); } catch (e) {}
FuzzerInjectionPoint(5);
    function f5(a6, a7, a8) {
FuzzerInjectionPoint(6);
        for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(7);
            ++a7;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f5();
FuzzerInjectionPoint(11);
    for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(12);
        v11 & v11;
FuzzerInjectionPoint(13);
        try { Map.apply(Float32Array, v1); } catch (e) {}
FuzzerInjectionPoint(14);
        const v17 = [-9,-9,-9,-9,-9];
FuzzerInjectionPoint(15);
        let v18;
FuzzerInjectionPoint(16);
        try { v18 = v17.sin(-9); } catch (e) {}
FuzzerInjectionPoint(17);
        delete v17[v18];
FuzzerInjectionPoint(18);
        delete v17[eval];
FuzzerInjectionPoint(19);
        const v22 = v3[v11];
FuzzerInjectionPoint(20);
        v22 << v22;
FuzzerInjectionPoint(21);
        [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(22);
        ("function").toLocaleLowerCase("function");
FuzzerInjectionPoint(23);
        class C27 {

        }
FuzzerInjectionPoint(25);
        const v30 = {

            set d(a29) {
FuzzerInjectionPoint(27);
            },

            type: "function",

            f: f2,

            call: f2,

            __proto__: v3,

        };
FuzzerInjectionPoint(33);
        v30[5];
FuzzerInjectionPoint(34);
        const v35 = { maxByteLength: 1073741825 };
FuzzerInjectionPoint(35);
        gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(36);
        const v42 = new Uint8ClampedArray(1024);
FuzzerInjectionPoint(37);
        v42.slice();
FuzzerInjectionPoint(38);
        try { v30.join(v30); } catch (e) {}
FuzzerInjectionPoint(39);
    }
FuzzerInjectionPoint(40);
}
FuzzerInjectionPoint(41);
f2();
FuzzerInjectionPoint(42);
f2();
FuzzerInjectionPoint(43);
const v49 = [[]];
FuzzerInjectionPoint(44);
let v51 = undefined;
FuzzerInjectionPoint(45);
v49[0];
FuzzerInjectionPoint(46);
v49[2];
FuzzerInjectionPoint(47);
v51 = v49;
FuzzerInjectionPoint(48);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(49);
f2();