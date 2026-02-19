
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Map();
FuzzerInjectionPoint(2);
const v5 = [-201,2147483648,2147483648,2147483648];
FuzzerInjectionPoint(3);
[];
FuzzerInjectionPoint(4);
[v5];
FuzzerInjectionPoint(5);
const v8 = /ab\b\d\bcd/dvi;
FuzzerInjectionPoint(6);
const v9 = /\u{12345}\u{23456}(Ba(?!bbb|bb)c*)/vsy;
FuzzerInjectionPoint(7);
const v10 = /[\0]+/usgy;
FuzzerInjectionPoint(8);
let v16 = {};
FuzzerInjectionPoint(9);
function f17() {
FuzzerInjectionPoint(10);
    function F18(a20, a21, a22, a23) {
FuzzerInjectionPoint(11);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    new F18(v10, 2147483649, v10, -201);
FuzzerInjectionPoint(14);
    new F18(v8, -201, v9, 256);
FuzzerInjectionPoint(15);
    new F18(v10, 2147483649, v10, 2147483649);
FuzzerInjectionPoint(16);
    const v27 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(17);
    try { v27.join(2147483649); } catch (e) {}
FuzzerInjectionPoint(18);
    v27.toReversed();
FuzzerInjectionPoint(19);
    const v30 = [53896,2,16,536870887,2146392764,4294967297,-4294967295];
FuzzerInjectionPoint(20);
    v30[2] = v30;
FuzzerInjectionPoint(21);
    const v31 = [54984];
FuzzerInjectionPoint(22);
    v30.concat(...v31, ...v31, ...v30, v31);
FuzzerInjectionPoint(23);
    for (let v33 = 0; v33 < 5; v33++) {
FuzzerInjectionPoint(24);
        v33 >>> v33;
FuzzerInjectionPoint(25);
        F18 !== v33++;
FuzzerInjectionPoint(26);
        let v38 = 10;
FuzzerInjectionPoint(27);
        let v39 = v38 / v38;
FuzzerInjectionPoint(28);
        v38--;
FuzzerInjectionPoint(29);
        const v41 = v39--;
FuzzerInjectionPoint(30);
        Math.floor(v10);
FuzzerInjectionPoint(31);
        v39 >>> v10;
FuzzerInjectionPoint(32);
        Math.log1p(v41);
FuzzerInjectionPoint(33);
        +v38;
FuzzerInjectionPoint(34);
        const v46 = v33 / v33;
FuzzerInjectionPoint(35);
        v46 - v46;
FuzzerInjectionPoint(36);
        const v48 = v27[v33];
FuzzerInjectionPoint(37);
        v16--;
FuzzerInjectionPoint(38);
        const v50 = v48.forEach;
FuzzerInjectionPoint(39);
        try { v50(); } catch (e) {}
FuzzerInjectionPoint(40);
        function f52(a53, a54, a55) {
FuzzerInjectionPoint(41);
        }
FuzzerInjectionPoint(42);
    }
FuzzerInjectionPoint(43);
    function f56(a57) {
FuzzerInjectionPoint(44);
        a57 ?? a57;
FuzzerInjectionPoint(45);
        a57 ?? a57;
FuzzerInjectionPoint(46);
    }
FuzzerInjectionPoint(47);
    f56();
FuzzerInjectionPoint(48);
    try { WeakMap.toString(); } catch (e) {}
FuzzerInjectionPoint(49);
    const v63 = [-1742816516,-40008];
FuzzerInjectionPoint(50);
    try { v63.at(); } catch (e) {}
FuzzerInjectionPoint(51);
    new Int16Array();
FuzzerInjectionPoint(52);
    new Float32Array(10);
FuzzerInjectionPoint(53);
    const v73 = [-12,127,-9007199254740992,1000,19700,-256,0,17757];
FuzzerInjectionPoint(54);
    try { v73(v27, v27); } catch (e) {}
FuzzerInjectionPoint(55);
    const v75 = new WeakMap();
FuzzerInjectionPoint(56);
    function f76(a77, a78, a79) {
FuzzerInjectionPoint(57);
        const v80 = { [v75]: a78, d: v73, e: v63 };
FuzzerInjectionPoint(58);
    }
FuzzerInjectionPoint(59);
    f76.length = f76;
FuzzerInjectionPoint(60);
}
FuzzerInjectionPoint(61);
f17();
FuzzerInjectionPoint(62);
f17();
FuzzerInjectionPoint(63);
%OptimizeMaglevOnNextCall(f17);
FuzzerInjectionPoint(64);
f17();
FuzzerInjectionPoint(65);