
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new BigInt64Array(256);
FuzzerInjectionPoint(2);
new Int32Array(223);
FuzzerInjectionPoint(3);
new Uint8ClampedArray(1760);
FuzzerInjectionPoint(4);
let v9 = 214;
FuzzerInjectionPoint(5);
new BigUint64Array(v9);
FuzzerInjectionPoint(6);
new BigUint64Array(127);
FuzzerInjectionPoint(7);
new BigUint64Array(8);
FuzzerInjectionPoint(8);
const v19 = [-128,1,-4294967296];
FuzzerInjectionPoint(9);
function f24() {
FuzzerInjectionPoint(10);
    const v26 = new Int16Array(7);
FuzzerInjectionPoint(11);
    let v27 = v26[6];
FuzzerInjectionPoint(12);
    v27--;
FuzzerInjectionPoint(13);
    let v29 = 151;
FuzzerInjectionPoint(14);
    let v30 = v29++;
FuzzerInjectionPoint(15);
    const v31 = v30--;
FuzzerInjectionPoint(16);
    v31 / v31;
FuzzerInjectionPoint(17);
    const v33 = new Uint32Array(0, 0, 0);
FuzzerInjectionPoint(18);
    v33.values();
FuzzerInjectionPoint(19);
    const v36 = new BigUint64Array(0, 0, 0);
FuzzerInjectionPoint(20);
    const v37 = v36.entries();
FuzzerInjectionPoint(21);
    const v38 = v19?.every;
FuzzerInjectionPoint(22);
    try { v38(v37); } catch (e) {}
FuzzerInjectionPoint(23);
    let v40;
FuzzerInjectionPoint(24);
    try { v40 = v36.copyWithin(0, Int16Array); } catch (e) {}
FuzzerInjectionPoint(25);
    try { v40.findIndex(); } catch (e) {}
FuzzerInjectionPoint(26);
    function f43(a44) {
FuzzerInjectionPoint(27);
        a44 - a44;
FuzzerInjectionPoint(28);
        const v46 = {};
FuzzerInjectionPoint(29);
    }
FuzzerInjectionPoint(30);
    try { f43(v19); } catch (e) {}
FuzzerInjectionPoint(31);
    const v48 = -(-4294967295);
FuzzerInjectionPoint(32);
    v48 + v48;
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
f24();
FuzzerInjectionPoint(35);
%PrepareFunctionForOptimization(f24);
FuzzerInjectionPoint(36);
%OptimizeMaglevOnNextCall(f24);
FuzzerInjectionPoint(37);
f24();
FuzzerInjectionPoint(38);
const v53 = new Date(Uint16Array);
FuzzerInjectionPoint(39);
v53.setHours();
FuzzerInjectionPoint(40);
function f58() {
FuzzerInjectionPoint(41);
    new Uint32Array(104, 104);
FuzzerInjectionPoint(42);
    const v61 = [-4096,4294967296];
FuzzerInjectionPoint(43);
    const v63 = Uint16Array.constructor;
FuzzerInjectionPoint(44);
    try { new v63(Uint32Array); } catch (e) {}
FuzzerInjectionPoint(45);
    new Uint16Array(v61);
FuzzerInjectionPoint(46);
    v9--;
FuzzerInjectionPoint(47);
    new BigUint64Array(Float64Array & 104, 104, 104);
FuzzerInjectionPoint(48);
    new Uint8Array();
FuzzerInjectionPoint(49);
    const v74 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(50);
    for (let v75 = 0; v75 < 5; v75++) {
FuzzerInjectionPoint(51);
        [v74,-163530867];
FuzzerInjectionPoint(52);
        Int16Array.f = BigUint64Array;
FuzzerInjectionPoint(53);
        [-3.0,-Infinity,0.18799975444074957,-1.0,1.5380932269082126e+308,3.0,0.7391707212245339];
FuzzerInjectionPoint(54);
    }
FuzzerInjectionPoint(55);
    return v74;
FuzzerInjectionPoint(56);
}
FuzzerInjectionPoint(57);
f58();
FuzzerInjectionPoint(58);
f58();
FuzzerInjectionPoint(59);
%OptimizeMaglevOnNextCall(f58);
FuzzerInjectionPoint(60);
f58();
FuzzerInjectionPoint(61);