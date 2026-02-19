
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2 = 809;
FuzzerInjectionPoint(2);
const v3 = v2++;
FuzzerInjectionPoint(3);
const v5 = new Uint8Array();
FuzzerInjectionPoint(4);
function f6(a7) {
FuzzerInjectionPoint(5);
    a7 ?? a7;
FuzzerInjectionPoint(6);
    const v9 = v5[v2];
FuzzerInjectionPoint(7);
    let v10;
FuzzerInjectionPoint(8);
    try { v10 = v9(v9, v9, v2, f6, a7); } catch (e) {}
FuzzerInjectionPoint(9);
    function f11() {
FuzzerInjectionPoint(10);
        const v12 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(11);
        for (let v13 = 0; v13 < 5; v13++) {
FuzzerInjectionPoint(12);
            [v12[v13]];
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        return 10;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    f11();
FuzzerInjectionPoint(17);
    v10 ?? v10;
FuzzerInjectionPoint(18);
    v10 ?? v10;
FuzzerInjectionPoint(19);
    BigInt64Array.e = BigInt64Array;
FuzzerInjectionPoint(20);
    new BigInt64Array(a7, 10);
FuzzerInjectionPoint(21);
    for (const v24 in "toTimeString") {
FuzzerInjectionPoint(22);
        v24[0];
FuzzerInjectionPoint(23);
        function F26(a28, a29, a30) {
FuzzerInjectionPoint(24);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(25);
            this.h = a30;
FuzzerInjectionPoint(26);
            this.f = v24;
FuzzerInjectionPoint(27);
        }
FuzzerInjectionPoint(28);
        const v31 = new F26();
FuzzerInjectionPoint(29);
        v31.h;
FuzzerInjectionPoint(30);
        new F26("toTimeString");
FuzzerInjectionPoint(31);
        new F26("undefined", 256, 256);
FuzzerInjectionPoint(32);
    }
FuzzerInjectionPoint(33);
    const v35 = v10 ?? v10;
FuzzerInjectionPoint(34);
    v35 ?? v35;
FuzzerInjectionPoint(35);
    const v38 = this.console;
FuzzerInjectionPoint(36);
    try { v38.dir(); } catch (e) {}
FuzzerInjectionPoint(37);
    this[10] = Uint8ClampedArray;
FuzzerInjectionPoint(38);
    let v40 = WebAssembly.JSTag;
FuzzerInjectionPoint(39);
    const t38 = "1073741823";
FuzzerInjectionPoint(40);
    delete t38.length;
FuzzerInjectionPoint(41);
    class C43 {

    }
FuzzerInjectionPoint(43);
    this[10] = 10;
FuzzerInjectionPoint(44);
}
FuzzerInjectionPoint(45);
new f6(v2);
FuzzerInjectionPoint(46);
f6();
FuzzerInjectionPoint(47);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(48);
f6(v3);