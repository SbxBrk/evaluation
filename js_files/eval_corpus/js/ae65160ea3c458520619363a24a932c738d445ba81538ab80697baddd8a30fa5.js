
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 7145;
FuzzerInjectionPoint(2);
function f7() {
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f8(a9) {
FuzzerInjectionPoint(5);
    const v12 = Math.max(undefined, undefined);
FuzzerInjectionPoint(6);
    return v12 % v12;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f8();
FuzzerInjectionPoint(9);
f8();
FuzzerInjectionPoint(10);
new Float64Array(64);
FuzzerInjectionPoint(11);
let v18 = [-1000000000.0,-426.22926789179473,-3.0,0.39103820237192366];
FuzzerInjectionPoint(12);
({"length":v18,} = [797.5876747537432,-1.0799828320073932e+308,0.2135683627793198,-2.2250738585072014e-308,-545477.4468957477,-1000000.0,274.4540197220433,2.220446049250313e-16,4.0]);
FuzzerInjectionPoint(13);
for (let v20 = 0; v20 < 5; v20++) {
FuzzerInjectionPoint(14);
    let v21 = 0;
FuzzerInjectionPoint(15);
    do {
FuzzerInjectionPoint(16);
        let v22 = new WebAssembly.Global({ value: "i32", mutable: true }, 0);
FuzzerInjectionPoint(17);
        v21++;
FuzzerInjectionPoint(18);
    } while ((() => {
FuzzerInjectionPoint(19);
            let v24 = 5;
FuzzerInjectionPoint(20);
            v24--;
FuzzerInjectionPoint(21);
            return v21 < v20;
FuzzerInjectionPoint(22);
        })())
FuzzerInjectionPoint(23);
    v0--;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
new Uint32Array(268435440);
FuzzerInjectionPoint(26);
new Uint8Array(129);
FuzzerInjectionPoint(27);
function f34() {
FuzzerInjectionPoint(28);
    const v35 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(29);
    for (let v36 = 0; v36 < 5; v36++) {
FuzzerInjectionPoint(30);
        const v37 = [-3.0,0.36458113761463207,Infinity,1e-15,0.8460133306966733,-4.0,1000.0,-0.0,0.0];
FuzzerInjectionPoint(31);
        function f38(a39) {
FuzzerInjectionPoint(32);
            return v37;
FuzzerInjectionPoint(33);
        }
FuzzerInjectionPoint(34);
        try { JSON.rawJSON(Date); } catch (e) {}
FuzzerInjectionPoint(35);
        const v43 = v35 != v36;
FuzzerInjectionPoint(36);
        v43 & v43;
FuzzerInjectionPoint(37);
    }
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
f34();
FuzzerInjectionPoint(40);
const v46 = f34();
FuzzerInjectionPoint(41);
%OptimizeMaglevOnNextCall(f34);
FuzzerInjectionPoint(42);
function f47(a48) {
FuzzerInjectionPoint(43);
    return a48;
FuzzerInjectionPoint(44);
}
FuzzerInjectionPoint(45);
class C49 extends f47 {

    128 = v46;

}
FuzzerInjectionPoint(48);
f34();