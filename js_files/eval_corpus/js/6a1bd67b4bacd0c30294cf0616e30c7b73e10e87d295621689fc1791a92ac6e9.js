
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    return f2;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
let v3 = 4294967296;
FuzzerInjectionPoint(5);
v3--;
FuzzerInjectionPoint(6);
function F5(a7, a8, a9, a10) {
FuzzerInjectionPoint(7);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
    const v14 = ("undefined").constructor.fromCharCode(1, v3, F5, a10);
FuzzerInjectionPoint(9);
    const v16 = new Int16Array();
FuzzerInjectionPoint(10);
    function f17() {
FuzzerInjectionPoint(11);
        return v14;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f2.toString = f17;
FuzzerInjectionPoint(14);
    JSON.parse(JSON.stringify({ [f2]: v16 }));
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
new F5(v3, 536870912, F5, -403294.31470661284);
FuzzerInjectionPoint(17);